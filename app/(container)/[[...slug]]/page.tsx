import { ROUTE_CHILDS, ROUTES } from "@/app/_constants/routes";
import DropZone from "@/app/ui/dropzone";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

export default function ContainerPage({params,}: Readonly<{params: Promise<{ slug?: string[] }>;}>) {
    return (
        <>
            <Suspense fallback={<div>Loading Content...</div>}>
                <DynamicRouteContent params={params}></DynamicRouteContent>
            </Suspense>
            <DropZone></DropZone>
        </>
    );
}

async function DynamicRouteContent({params,}: Readonly<{params: Promise<{ slug?: string[] }>;}>) {
    
    const { slug } = await params;

    const currentTab = `/${slug?.join('/') || 'images'}`;
    console.log(currentTab);
    const applicableRoutes = Object.values(ROUTES);
    if (!applicableRoutes.includes(currentTab)) {
        notFound();
    } else if (currentTab == '/pdfs' || currentTab == '/images') {
        redirect(`${ROUTE_CHILDS[currentTab as keyof typeof ROUTES][0]}`);
    }

  if (!slug) {
    return <div>Root Main Page</div>;
  }

  return <div>Sub-route: {slug.join('/')}</div>;
}