'use client';
import { useState } from "react"
import HowItWorks from "./how-it-works";

export default function HeaderButtons() {

    const [showHowItWorks, setShowHowItWorks] = useState(false);

    return (
        <div>
            <button onClick={() => setShowHowItWorks(true)} className="bg-transparent border-solid border border-border-subtle cursor-pointer text-brand-foreground px-3 py-2 rounded-lg hover:bg-brand-primary hover:text-white transition-colors duration-200">
                <span className="text-xs font-bold flex">How it works</span>
            </button>
            {showHowItWorks && <HowItWorks onBackDropClick={() => setShowHowItWorks(false)}></HowItWorks>}
        </div>
    )
}