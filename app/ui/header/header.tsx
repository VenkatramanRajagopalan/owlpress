import Logo from "./logo";
import ClientSafeBanner from "../client-safe-banner";
import HeaderButtons from "./header-buttons";

export default function AppHeader() {
    return (
        <>
            <header className="bg-header h-14 flex justify-between items-center p-2 w-full border-b-2 mb-4 border-border-subtle">
                <Logo displayName={true} displayVersion={true} />
                <div className="hidden md:block"><ClientSafeBanner></ClientSafeBanner></div>
                <HeaderButtons></HeaderButtons>
            </header>
            <div className="flex justify-center md:hidden"><ClientSafeBanner></ClientSafeBanner></div>
        </>
    )
}