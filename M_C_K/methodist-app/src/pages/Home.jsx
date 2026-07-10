import HeroSection from "../components/homepage/HeroSection/HeroSection";
import HomeRecentSermons from "../components/sections/HomeRecentSermons/HomeRecentSermons";
import HomeMinistries from "../components/sections/HomeMinistries/HomeMinistries";
import HomeTestimonials from "../components/sections/HomeTestimonials/HomeTestimonials";
import HomeServiceTimes from "../components/sections/HomeServiceTimes/HomeServiceTimes";
import HomeStoryValues from "../components/sections/HomeStoryValues/HomeStoryValues";
import HomeUpcomingEvents from "../components/sections/HomeUpcomingEvents/HomeUpcomingEvents";
import WelcomeSection from "../components/sections/WelcomeSection/WelcomeSection";
import HomeGiving from "../components/sections/HomeGiving/HomeGiving";
import HomeContact from "../components/sections/HomeContact/HomeContact";



export default function Home() {
  return (
    <>
      <HeroSection />
      <WelcomeSection />
      <HomeStoryValues />
      <HomeServiceTimes />
      <HomeUpcomingEvents />
      <HomeRecentSermons />
      <HomeMinistries />
      <HomeTestimonials />
      <HomeGiving />
      <HomeContact />
    </>
  );
}
