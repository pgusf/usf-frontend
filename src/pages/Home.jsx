import "../styles/home.css";
import VideoHero from "../sections/VideoHero/VideoHero";
import Hero from "../sections/Hero/Hero";
import Offerings from "../sections/Offerings/Offerings";
import Network from "../sections/Network/Network";
import Channels from "../sections/Channels/Channels";
import SurplusLoop from "../sections/SurplusLoop/SurplusLoop";
import EngineeringSearch from "../sections/EngineeringSearch/EngineeringSearch";
import Lifecycle from "../sections/Lifecycle/Lifecycle";
import Services from "../sections/Services/Services";
import Community from "../sections/Community/Community";
import Faq from "../sections/Faq/Faq";
import GetStarted from "../sections/GetStarted/GetStarted";
import Categories from "../sections/Categories/Categories";
import CatalogFlipbook from "../sections/CatalogFlipbook/CatalogFlipbook";

export default function Home() {
  return (
    <main className="hx">
      <VideoHero />
      <CatalogFlipbook />
      <Hero />
      <Categories />
      <Offerings />
      <Network />
      <Channels />
      <SurplusLoop />
      <EngineeringSearch />
      <Lifecycle />
      <Services />
      <Community />
      <Faq />
      <GetStarted />
    </main>
  );
}
