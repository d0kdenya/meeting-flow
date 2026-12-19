import {
    AudioLines,
    Code2,
    ShieldCheck,
} from 'lucide-react';

export function Footer() {
    return (
        <footer className="mt-auto border-t border-border/70">
            <div
                className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-xs text-muted sm:flex-row sm:px-8">
                <div className="flex items-center gap-2">
                    <AudioLines size={16}/>

                    <span>
            © 2026 MeetingFlow
          </span>
                </div>

                <div className="flex items-center gap-2 text-center">
                    <ShieldCheck size={15}/>

                    <span>
            Без хранения текстов в базе приложения
          </span>
                </div>

                <div className="flex items-center gap-2">
                    <Code2
                        size={16}
                        className="text-accent-hover"
                    />

                    <span>
            Developed by{' '}
                        <span className="font-bold tracking-wide text-accent-hover">
              sh0cker
            </span>
          </span>
                </div>
            </div>
        </footer>
    );
}