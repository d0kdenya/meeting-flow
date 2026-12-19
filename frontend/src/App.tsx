import {
    useRef,
    useState,
} from 'react';

import {
    ArrowRight,
    CalendarDays,
    FileText,
    Sparkles,
    UsersRound,
} from 'lucide-react';

import {
    analyzeMeeting,
} from './api/meetings.api';

import {
    Header,
} from './components/Header';

import {
    Footer,
} from './components/Footer';

import {
    TranscriptPanel,
} from './components/TranscriptPanel';

import {
    ResultPanel,
} from './components/ResultPanel';

import {
    MAX_TRANSCRIPT_LENGTH,
} from './constants/meeting.constants';

import type {
    MeetingAnalysis,
} from './types/meeting.types';

function App() {
    const [transcript, setTranscript] =
        useState('');

    const [result, setResult] =
        useState<MeetingAnalysis | null>(null);

    const [isLoading, setIsLoading] =
        useState(false);

    const [error, setError] =
        useState<string | null>(null);

    const [validationError, setValidationError] =
        useState<string | null>(null);

    const requestInProgress = useRef(false);

    function handleTranscriptChange(value: string) {
        setTranscript(value);
        setValidationError(null);
        setError(null);
        setResult(null);
    }

    async function handleAnalyze() {
        if (requestInProgress.current) {
            return;
        }

        const normalizedTranscript = transcript.trim();

        if (!normalizedTranscript) {
            setValidationError(
                'Введите текст встречи для анализа.',
            );

            return;
        }

        if (
            normalizedTranscript.length >
            MAX_TRANSCRIPT_LENGTH
        ) {
            setValidationError(
                'Текст встречи не должен превышать 12 000 символов.',
            );

            return;
        }

        requestInProgress.current = true;

        setValidationError(null);
        setError(null);
        setResult(null);
        setIsLoading(true);

        try {
            const analysis = await analyzeMeeting(
                normalizedTranscript,
            );

            setResult(analysis);
        } catch (requestError: unknown) {
            setError(
                requestError instanceof Error
                    ? requestError.message
                    : 'Произошла непредвиденная ошибка. Попробуйте ещё раз.',
            );
        } finally {
            requestInProgress.current = false;
            setIsLoading(false);
        }
    }

    return (
        <div className="app-background flex min-h-screen flex-col">
            <Header/>

            <main className="mx-auto w-full max-w-7xl flex-1 px-5 pb-16 sm:px-8">
                <section className="fade-in pb-10 pt-12 sm:pb-12 sm:pt-16">
                    <div
                        className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1.5 text-xs font-medium tracking-wide text-accent-hover">
                        <Sparkles size={14}/>
                        AI-POWERED WORKSPACE
                    </div>

                    <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
                        От обсуждений
                        <br/>

                        <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              к действиям.
            </span>
                    </h1>

                    <p className="mt-5 max-w-xl text-sm leading-7 text-secondary sm:text-base">
                        Превратите любую встречу в краткое резюме
                        и конкретный план действий. Искусственный
                        интеллект выделит главное, определит
                        ответственных и сроки выполнения.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-secondary">
            <span className="flex items-center gap-2">
              <FileText
                  size={15}
                  className="text-accent-hover"
              />
              Краткое резюме
            </span>

                        <span className="flex items-center gap-2">
              <UsersRound
                  size={15}
                  className="text-accent-hover"
              />
              Ответственные
            </span>

                        <span className="flex items-center gap-2">
              <CalendarDays
                  size={15}
                  className="text-accent-hover"
              />
              Дедлайны
            </span>
                    </div>
                </section>

                <section className="relative grid items-stretch gap-5 lg:grid-cols-2 lg:gap-6">
                    <TranscriptPanel
                        transcript={transcript}
                        isLoading={isLoading}
                        validationError={validationError}
                        onTranscriptChange={handleTranscriptChange}
                        onAnalyze={handleAnalyze}
                    />

                    <div className="pointer-events-none absolute left-1/2 top-20 z-10 hidden -translate-x-1/2 lg:block">
                        <div
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-accent-hover">
                            <ArrowRight size={17}/>
                        </div>
                    </div>

                    <ResultPanel
                        result={result}
                        isLoading={isLoading}
                        error={error}
                        onRetry={handleAnalyze}
                    />
                </section>

                <section className="mt-10 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-border/70 bg-surface/40 p-5">
                        <div className="mb-3 flex items-center gap-2 text-accent-hover">
                            <FileText size={18}/>

                            <span className="text-xs font-semibold">
                ШАГ 01
              </span>
                        </div>

                        <h3 className="text-sm font-semibold text-primary">
                            Добавьте текст
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-secondary">
                            Вставьте расшифровку встречи,
                            рабочие заметки или протокол обсуждения.
                        </p>
                    </div>

                    <div className="rounded-xl border border-border/70 bg-surface/40 p-5">
                        <div className="mb-3 flex items-center gap-2 text-accent-hover">
                            <Sparkles size={18}/>

                            <span className="text-xs font-semibold">
                ШАГ 02
              </span>
                        </div>

                        <h3 className="text-sm font-semibold text-primary">
                            Запустите AI-анализ
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-secondary">
                            Модель обработает текст, выделит решения
                            и сформирует структурированный результат.
                        </p>
                    </div>

                    <div className="rounded-xl border border-border/70 bg-surface/40 p-5">
                        <div className="mb-3 flex items-center gap-2 text-accent-hover">
                            <UsersRound size={18}/>

                            <span className="text-xs font-semibold">
                ШАГ 03
              </span>
                        </div>

                        <h3 className="text-sm font-semibold text-primary">
                            Переходите к действиям
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-secondary">
                            Получите список задач, ответственных
                            и сроков. Скопируйте результат для команды.
                        </p>
                    </div>
                </section>
            </main>

            <Footer/>
        </div>
    );
}

export default App;