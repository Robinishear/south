import { Navbar } from "@/components/ui/navbar/Navbar";
import Banner from "@/pages/home/banner/Banner";
import Footer from "@/pages/home/footer/Footer";
import LatestNews from "@/pages/home/latestNews/LatestNews";
import Marquee from "@/pages/home/marquee/Marquee";
import Welcome from "@/pages/home/welcome/Welcome";
import WhyChooseUs from "@/pages/home/whyChooseUs/WhyChooseUs";
import YouTubeVideo from "@/pages/home/youtubeVideo/YoutubeVideo";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Marquee />
      <Navbar />
      <Banner />
      <Welcome />
      <LatestNews />
      <YouTubeVideo />
      <WhyChooseUs />
      <Footer />
    </div>
  );
}
