import type {
    AnalyzeMeetingRequest,
    ApiErrorResponse,
    MeetingAnalysis,
} from '../types/meeting.types';

export async function analyzeMeeting(
    transcript: string,
): Promise<MeetingAnalysis> {
    const request: AnalyzeMeetingRequest = {
        transcript,
    };

    let response: Response;

    try {
        response = await fetch('/api/meetings/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(request),
            signal: AbortSignal.timeout(45_000),
        });
    } catch (error: unknown) {
        if (
            error instanceof DOMException &&
            error.name === 'TimeoutError'
        ) {
            throw new Error(
                'Анализ занял слишком много времени! Попробуйте ещё раз позже!', {cause: error},
            );
        }

        throw new Error(
            'Не удалось подключиться к серверу! Проверьте соединение и попробуйте ещё раз!', {cause: error},
        );
    }

    if (!response.ok) {
        let errorBody: ApiErrorResponse | null = null;

        try {
            errorBody = await response.json();
        } catch {
            //
        }

        if (response.status === 429) {
            throw new Error(
                'Слишком много запросов! Подождите немного и попробуйте снова!',
            );
        }

        if (Array.isArray(errorBody?.message)) {
            throw new Error(errorBody?.message.join(' '));
        }

        if (typeof errorBody?.message === 'string') {
            throw new Error(errorBody?.message);
        }

        throw new Error(
            'Не удалось выполнить анализ встречи! Попробуйте ещё раз!',
        );
    }

    return (await response.json()) as MeetingAnalysis;
}