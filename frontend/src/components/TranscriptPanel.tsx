import {
    AlertCircle,
    FileText,
    LoaderCircle,
    Sparkles,
    Trash2,
    WandSparkles,
} from 'lucide-react';

import {
    DEMO_TRANSCRIPT,
    MAX_TRANSCRIPT_LENGTH,
} from '../constants/meeting.constants';
import type {TranscriptPanelProps} from "../types/panel.types.ts";

export function TranscriptPanel({
                                    transcript,
                                    isLoading,
                                    validationError,
                                    onTranscriptChange,
                                    onAnalyze,
                                }: TranscriptPanelProps) {
    const isNearLimit =
        transcript.length >= MAX_TRANSCRIPT_LENGTH * 0.9;

    return (
        <section className="panel flex min-w-0 flex-col p-5 sm:p-7">
            <div className="mb-6 flex items-start gap-3">
                <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-hover">
                    <FileText size={21}/>
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-primary">
                        Текст встречи
                    </h2>

                    <p className="mt-1 text-sm text-secondary">
                        Вставьте расшифровку или заметки встречи
                    </p>
                </div>
            </div>

            <form
                className="flex flex-1 flex-col"
                onSubmit={(event) => {
                    event.preventDefault();
                    onAnalyze();
                }}
            >
                <label
                    htmlFor="transcript"
                    className="mb-2 text-sm font-medium text-secondary"
                >
                    Расшифровка встречи
                </label>

                <textarea
                    id="transcript"
                    value={transcript}
                    onChange={(event) => {
                        onTranscriptChange(event.target.value);
                    }}
                    disabled={isLoading}
                    maxLength={MAX_TRANSCRIPT_LENGTH}
                    aria-invalid={Boolean(validationError)}
                    aria-describedby={
                        validationError
                            ? 'transcript-error'
                            : 'transcript-counter'
                    }
                    placeholder="Например: сегодня обсудили подготовку к релизу. Анна подготовит макет к среде, а Михаил проверит авторизацию..."
                    className={`min-h-[320px] w-full flex-1 resize-y rounded-xl border bg-surface-input p-4 text-sm leading-7 text-primary transition-colors placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/10 disabled:opacity-70 sm:min-h-[360px] ${
                        validationError
                            ? 'border-red-500/70'
                            : 'border-border'
                    }`}
                />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <span
              id="transcript-counter"
              className={`text-xs tabular-nums ${
                  isNearLimit
                      ? 'text-amber-400'
                      : 'text-muted'
              }`}
          >
            {transcript.length.toLocaleString('ru-RU')}
              {' / '}
              {MAX_TRANSCRIPT_LENGTH.toLocaleString('ru-RU')}
          </span>

                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            disabled={isLoading}
                            onClick={() => {
                                onTranscriptChange(DEMO_TRANSCRIPT);
                            }}
                            className="flex items-center gap-1.5 text-xs font-medium text-accent-hover transition-colors hover:text-violet-300 disabled:opacity-40"
                        >
                            <WandSparkles size={14}/>
                            Вставить пример
                        </button>

                        <button
                            type="button"
                            disabled={isLoading || !transcript}
                            onClick={() => {
                                onTranscriptChange('');
                            }}
                            aria-label="Очистить текст встречи"
                            title="Очистить текст"
                            className="flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-red-400 disabled:opacity-40"
                        >
                            <Trash2 size={14}/>
                            Очистить
                        </button>
                    </div>
                </div>

                {validationError && (
                    <div
                        id="transcript-error"
                        role="alert"
                        className="mt-4 flex items-center gap-2 text-sm text-red-400"
                    >
                        <AlertCircle
                            size={16}
                            className="shrink-0"
                        />

                        {validationError}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="accent-button mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-semibold text-white"
                >
                    {isLoading ? (
                        <>
                            <LoaderCircle
                                size={19}
                                className="animate-spin"
                            />
                            Анализируем встречу...
                        </>
                    ) : (
                        <>
                            <Sparkles size={19}/>
                            Анализировать встречу
                        </>
                    )}
                </button>

                <p className="mt-3 text-center text-xs leading-5 text-muted">
                    Текст передаётся AI-провайдеру для анализа.
                    Не добавляйте конфиденциальные данные.
                </p>
            </form>
        </section>
    );
}