import {
    AudioLines,
    Sparkles,
} from 'lucide-react';

export function Header() {
    return (
        <header className="border-b border-border/70">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
                <div className="flex items-center gap-3">
                    <div
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent shadow-lg shadow-violet-500/20">
                        <AudioLines
                            size={25}
                            className="text-white"
                        />
                    </div>

                    <div>
                        <div className="text-xl font-bold tracking-tight text-primary">
                            Meeting
                            <span className="text-accent-hover">
                Flow
              </span>
                        </div>

                        <p className="text-xs text-muted">
                            AI Meeting Assistant
                            <span className="mx-1.5">·</span>
                            <span className="font-medium text-accent-hover">
                By sh0cker
              </span>
                        </p>
                    </div>
                </div>

                <div
                    className="hidden items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1.5 text-xs font-medium text-accent-hover sm:flex">
                    <Sparkles size={13}/>
                    Powered by sh0cker
                </div>
            </div>
        </header>
    );
}