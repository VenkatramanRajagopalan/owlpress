import { Suspense } from "react";
import AppHeader from "../ui/header/header";
import Sidebar from "../ui/sidebar/sidebar";

export default function ContainerLayout({ children }: {readonly children: React.ReactNode}) {
  return (
    <main>
        <AppHeader></AppHeader>
        {/* <Suspense fallback={<div>Loading Sidebar...</div>}>
          <Sidebar></Sidebar>
        </Suspense> */}
        <Suspense fallback={<div>Loading Content...</div>}>
          <div>{children}</div>
        </Suspense>
    </main>
  );
}