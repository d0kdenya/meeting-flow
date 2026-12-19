import {
    LoaderCircle,
} from 'lucide-react';

export function AnalysisSkeleton() {
    return (
        <div
            role="status"
            aria-live="polite"
            className="fade-in space-y-6"
        >
            <div className="flex items-center gap-3 rounded-xl border border-accent/20 bg-accent/5 p-4">
                <LoaderCircle
                    size={21}
                    className="shrink-0 animate-spin text-accent-hover"
                />

                <div>
                    <p className="text-sm font-medium text-accent-hover">
                        AI анализирует встречу
                    </p>

                    <p className="mt-1 text-xs text-secondary">
                        Извлекаем основные решения и задачи
                    </p>
                </div>
            </div>

            <div className="space-y-3">
                <div className="skeleton h-3 w-28 rounded"/>

                <div className="space-y-3 rounded-xl border border-border bg-surface-input p-4">
                    <div className="skeleton h-3 w-full rounded"/>
                    <div className="skeleton h-3 w-11/12 rounded"/>
                    <div className="skeleton h-3 w-2/3 rounded"/>
                </div>
            </div>

            <div className="space-y-3">
                <div className="skeleton h-3 w-20 rounded"/>

                {Array.from({length: 3}, (_, index) => (
                    <div
                        key={index}
                        className="rounded-xl border border-border bg-surface-input p-4"
                    >
                        <div className="flex items-start gap-3">
                            <div className="skeleton h-7 w-7 shrink-0 rounded-lg"/>

                            <div className="flex-1 space-y-3">
                                <div className="skeleton h-3 w-4/5 rounded"/>

                                <div className="flex gap-2">
                                    <div className="skeleton h-6 w-20 rounded-md"/>
                                    <div className="skeleton h-6 w-24 rounded-md"/>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}