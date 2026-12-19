import type {MeetingAnalysis} from "./meeting.types.ts";

export interface ResultPanelProps {
    result: MeetingAnalysis | null;
    isLoading: boolean;
    error: string | null;
    onRetry: () => void;
}

export interface TranscriptPanelProps {
    transcript: string;
    isLoading: boolean;
    validationError: string | null;
    onTranscriptChange: (value: string) => void;
    onAnalyze: () => void;
}