import { z } from 'zod';

export const meetingTaskSchema = z.strictObject({
  description: z.string().trim().min(1),
  assignee: z.string().trim().min(1).nullable(),
  deadline: z.string().trim().min(1).nullable(),
});

export const meetingAnalysisSchema = z.strictObject({
  summary: z.string().trim().min(1),
  tasks: z.array(meetingTaskSchema),
});

export type MeetingTask = z.infer<typeof meetingTaskSchema>;

export type MeetingAnalysis = z.infer<typeof meetingAnalysisSchema>;
