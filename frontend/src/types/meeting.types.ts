export interface MeetingTask {
    description: string;
    assignee: string | null;
    deadline: string | null;
}

export interface MeetingAnalysis {
    summary: string;
    tasks: MeetingTask[];
}

export interface AnalyzeMeetingRequest {
    transcript: string;
}

export interface ApiErrorResponse {
    message?: string | string[];
    error?: string;
    statusCode?: number;
}