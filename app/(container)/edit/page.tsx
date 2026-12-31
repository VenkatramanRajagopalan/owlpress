import { Metadata } from "next";
import EditPageComponent from "@/app/ui/page-content/edit-page";

export const metadata: Metadata = {
  title: 'Process files',
};

export default function EditPage() {
    return (
        <EditPageComponent></EditPageComponent>
    )
}