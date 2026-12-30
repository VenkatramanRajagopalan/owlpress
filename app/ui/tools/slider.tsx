export default function Slider({min, max, step, value, onSliderValueChange}: Readonly<{min: number, max: number, step: number, value: number, onSliderValueChange: (value: string) => void}>) {
    
    const quality = ((value - min) / (max - min)) * 100;
    
    return (
        <fieldset id="convertImageQualityFieldContainer" className="relative text-foreground mt-3 w-50 group">
            <legend key={'convertToLegend'} className="font-medium mb-1">Quality:</legend>
            <div
                style={{
                    // Keeps the tooltip centered over a 20px (w-5) thumb from 0% to 100%
                    left: `calc(${quality}% + (${10-quality*0.2}px))`,
                }}
                className="absolute -translate-x-1/2 pointer-events-none
                        opacity-0 -top-7 scale-95 transition-all duration-150
                        group-hover:opacity-100 group-focus-within:opacity-100 group-active:opacity-100 group-active:scale-100
                        bg-card text-foreground text-xs font-semibold px-2 py-1 rounded shadow-md"
            >
                {value}
                {/* Small downward triangle pointer */}
                <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-inherit rotate-45" />
            </div>
            <input
                id="imageQuality"
                type="range"
                min={min}
                max={max}
                step={step}
                name="shipping"
                value={value}
                style={{
                    background: `linear-gradient(to right, #C86D3B ${quality}%, #e5e7eb ${quality}%)`,
                }}
                onChange={(e) => {onSliderValueChange(e.target.value)}}
                className="z-10 h-2.5 w-50 rounded-lg accent-brand-accent appearance-none ring-brand-primary focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2
                            [&::-webkit-slider-thumb]:appearance-none
                            [&::-webkit-slider-thumb]:w-5
                            [&::-webkit-slider-thumb]:h-5
                            [&::-webkit-slider-thumb]:rounded-full
                            [&::-webkit-slider-thumb]:bg-brand-primary
                            [&::-webkit-slider-thumb]:shadow-md
                            [&::-webkit-slider-thumb]:transition-transform
                            [&::-webkit-slider-thumb]:hover:scale-110
                            [&::-moz-range-thumb]:w-5
                            [&::-moz-range-thumb]:h-5
                            [&::-moz-range-thumb]:rounded-full
                            [&::-moz-range-thumb]:bg-brand-primary
                            [&::-moz-range-thumb]:border-none"
            />
            <span className="text-xs float-left font-semibold">Low</span>
            <span className="text-xs float-right font-semibold">High</span>
        </fieldset>
    )
}