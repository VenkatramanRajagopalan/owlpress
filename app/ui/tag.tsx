export default function Tag({text}: {text: string}) {
    return (
        <span className="bg-brand-primary rounded-md text-xs text-white px-2 py-0.5">{text}</span>
    )
}