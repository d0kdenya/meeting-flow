import {
    CalendarDays,
    UserRound,
} from 'lucide-react';

import type {
    MeetingTask,
} from '../types/meeting.types';

interface TaskCardProps {
    task: MeetingTask;
    index: number;
}

export function TaskCard({
                             task,
                             index,
                         }: TaskCardProps) {
    return (
        <article
            className="fade-in rounded-xl border border-border bg-surface-input p-4 transition-colors hover:border-accent/40"
            style={{
                animationDelay: `${Math.min(index, 10) * 70}ms`,
            }}
        >
            <div className="flex items-start gap-3">
                <div
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-xs font-semibold tabular-nums text-accent-hover">
                    {String(index + 1).padStart(2, '0')}
                </div>

                <div className="min-w-0 flex-1">
                    <h3 className="break-words text-sm font-medium leading-6 text-primary">
                        {task.description}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
            <span
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs ${
                    task.assignee
                        ? 'bg-accent/10 text-accent-hover'
                        : 'bg-surface-hover text-muted'
                }`}
            >
              <UserRound
                  size={13}
                  className="shrink-0"
              />

                {task.assignee ?? 'Не назначен'}
            </span>

                        <span
                            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs ${
                                task.deadline
                                    ? 'bg-amber-400/10 text-amber-300'
                                    : 'bg-surface-hover text-muted'
                            }`}
                        >
              <CalendarDays
                  size={13}
                  className="shrink-0"
              />

                            {task.deadline ?? 'Без срока'}
            </span>
                    </div>
                </div>
            </div>
        </article>
    );
}