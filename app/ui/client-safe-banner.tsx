import { LockClosedIcon } from '@heroicons/react/16/solid';
// import { ArrowRightIcon } from '@heroicons/react/24/outline';

export default function ClientSafeBanner() {
    return (
        <div className="inline-flex align-middle px-4 drop-shadow-xl shadow-safe-banner-background rounded-4xl bg-safe-banner-background text-brand-accent py-2 text-xs text-center border border-brand-accent">
            <LockClosedIcon className="w-4 h-4 mr-1" /> <span>100% Client-Side &bull; Files Never Leave Your Device</span>
        </div>
    )
}