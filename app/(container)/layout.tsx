import { Suspense } from "react";
import AppHeader from "../ui/header/header";
import { FileSessionProvider } from "../ui/file-session-provider";

export default function ContainerLayout({ children }: {readonly children: React.ReactNode}) {

  return (
    <main>
        <AppHeader></AppHeader>
        <Suspense fallback={<div>Loading Content...</div>}>
          <FileSessionProvider>
            {children}
          </FileSessionProvider>
        </Suspense>
    </main>
  );
}