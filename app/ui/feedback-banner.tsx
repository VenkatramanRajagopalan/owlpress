import clsx from "clsx";
import { FEEDBACK_TYPE } from "../shared/_constants/feedback";
import { useState } from "react";

const DEFAULT_AUTO_HIDE_DURATION = 5000;

export default function FeedbackBanner({msg, type, autoHide, onFeedbackClose, autoHideDelay = DEFAULT_AUTO_HIDE_DURATION}: {msg: string, type: FEEDBACK_TYPE, autoHide: boolean, onFeedbackClose: () => void, autoHideDelay?: number}) {
    
    const [hideMessage, setHideMessage] = useState(false);

    if (autoHide) {
        setTimeout(() => {
            setHideMessage(true);
            onFeedbackClose();
        }, autoHideDelay);
    }

    if (!hideMessage) {
        return (
            <div className={clsx(
                "fixed top-5 right-5 border z-10 w-auto px-6 py-3 rounded-xl",
                type == FEEDBACK_TYPE.ERROR && 'border-app-error-foreground bg-app-error-bg text-app-error-foreground',
                type == FEEDBACK_TYPE.SUCCESS && 'border-app-success-foreground bg-app-success-bg text-app-success-foreground',
                type == FEEDBACK_TYPE.WARNING && 'border-app-warning-foreground bg-app-warning-bg text-app-warning-foreground'
            )}>
                <span className="font-semibold">{msg}</span>
            </div>
        )
    } else {
        return null;
    }
}