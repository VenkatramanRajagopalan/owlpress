import { Metadata } from "next";
import UploadPageComponent from "@/app/ui/page-content/upload-page";

export const metadata: Metadata = {
  title: 'Upload files',
};

export default function UploadPage() {

    return (
        <UploadPageComponent></UploadPageComponent>
    );
}