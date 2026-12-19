import {
  BadGatewayException,
  BadRequestException,
  GatewayTimeoutException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { OpenAI } from 'openai';
import { ConfigService } from '@nestjs/config';
import {
  MeetingAnalysis,
  meetingAnalysisSchema,
} from '../meetings/schemas/meeting-analysis.schema';
import { z } from 'zod';
import { MEETING_ANALYSIS_PROMPT } from './prompts/meeting-analysis.prompt';

@Injectable()
export class LlmService {
  private readonly logger = new Logger(LlmService.name);

  private readonly client: OpenAI;
  private readonly model: string;
  private readonly systemPrompt: string;

  constructor(private readonly configService: ConfigService) {
    this.model = this.configService.getOrThrow<string>('LLM_MODEL');

    this.systemPrompt =
      this.configService.get<string>('LLM_SYSTEM_PROMPT')?.trim() ||
      MEETING_ANALYSIS_PROMPT;

    this.client = new OpenAI({
      apiKey: this.configService.getOrThrow<string>('LLM_API_KEY'),
      baseURL: this.configService.getOrThrow<string>('LLM_BASE_URL'),
      timeout: Number(
        this.configService.get<string>('LLM_TIMEOUT_MS', '30_000'),
      ),
      maxRetries: 0,
    });
  }

  async analyzeMeeting(transcript: string): Promise<MeetingAnalysis> {
    let content: string | null | undefined;

    try {
      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: 'system',
            content: this.systemPrompt,
          },
          {
            role: 'user',
            content: JSON.stringify({ transcript }),
          },
        ],
        temperature: 0.2,
        max_completion_tokens: 4_096,
        response_format: {
          type: 'json_schema',
          json_schema: {
            name: 'meeting_analysis',
            strict: true,
            schema: z.toJSONSchema(meetingAnalysisSchema),
          },
        },
      });

      content = response.choices[0]?.message.content;
    } catch (e: unknown) {
      this.handleProviderError(e);
    }

    if (!content) {
      this.logger.warn('LLM provider returned an empty response!');

      throw new BadGatewayException(
        'Не удалось получить результат анализа! Попробуйте ещё раз!',
      );
    }

    return this.parseResponse(content);
  }

  private parseResponse(content: string): MeetingAnalysis {
    let parsed: unknown;

    try {
      parsed = JSON.parse(content);
    } catch {
      this.logger.warn('LLM provider returned invalid JSON');

      throw new BadGatewayException(
        'Получен некорректный ответ от сервиса анализа! Попробуйте ещё раз!',
      );
    }

    const result = meetingAnalysisSchema.safeParse(parsed);

    if (!result.success) {
      this.logger.warn('LLM response failed schema validation!');

      throw new BadGatewayException(
        'Не удалось обработать результат анализа! Попробуйте ещё раз!',
      );
    }

    return result.data;
  }

  private handleProviderError(e: unknown): never {
    if (e instanceof OpenAI.APIConnectionTimeoutError) {
      this.logger.warn('LLM provider request timed out!');

      throw new GatewayTimeoutException(
        'Анализ занял слишком много времени! Попробуйте ещё раз!',
      );
    }

    if (e instanceof OpenAI.RateLimitError) {
      this.logger.warn('LLM provider rate limit exceeded!');

      throw new ServiceUnavailableException(
        'Сервис анализа временно недоступен! Попробуйте ещё раз позже!',
      );
    }

    if (e instanceof OpenAI.APIError) {
      this.logger.error(
        `LLM provider API error. Status: ${e.status ?? 'unknown'}`,
      );

      throw new BadGatewayException(
        'Сервис анализа временно недоступен! Попробуйте ещё раз!',
      );
    }

    this.logger.error(`Unexpected LLM provider error!`);

    throw new BadGatewayException(
      'Произошла ошибка при анализе встречи! Попробуйте ещё раз!',
    );
  }
}
