import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { MeetingsService } from './meetings.service';
import { Throttle } from '@nestjs/throttler';
import { AnalyzeMeetingDto } from './dto/analyze-meeting.dto';
import { MeetingAnalysis } from './schemas/meeting-analysis.schema';

@Controller('meetings')
export class MeetingsController {
  constructor(private readonly meetingsService: MeetingsService) {}

  @Post('analyze')
  @HttpCode(HttpStatus.OK)
  @Throttle({
    default: {
      limit: 5,
      ttl: 60_000,
    }
  })
  async analyze(
    @Body() dto: AnalyzeMeetingDto,
  ): Promise<MeetingAnalysis> {
    return this.meetingsService.analyze(dto.transcript);
  }
}
