import { Injectable } from '@nestjs/common';
import { LlmService } from '../llm/llm.service';
import { MeetingAnalysis } from './schemas/meeting-analysis.schema';

@Injectable()
export class MeetingsService {
  constructor(private readonly llmService: LlmService) {}

  async analyze(transcript: string): Promise<MeetingAnalysis> {
    return this.llmService.analyzeMeeting(transcript);
  }
}
