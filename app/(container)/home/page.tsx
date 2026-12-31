import HomePageComponent from "@/app/ui/page-content/home-page";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Home',
};

export default function HomePage() {

    return (
        <HomePageComponent></HomePageComponent>
    )
}