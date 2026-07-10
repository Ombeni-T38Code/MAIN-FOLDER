import Hero from "../components/sections/Hero";
import Stats from "../components/sections/Stats";
import About from "../components/sections/About";
import Programs from "../components/sections/Programs";
import Volunteer from "../components/sections/Volunteer";
import DonateForm from "../components/sections/DonateForm";
import ContactForm from "../components/sections/ContactForm";

export default function Home() {
  const scrollToDonate = () => {
    const donateSection = document.getElementById("donate");

    if (donateSection) {
      donateSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const scrollToPrograms = () => {
    const programsSection = document.getElementById("programs");

    if (programsSection) {
      programsSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <main className="overflow-hidden">
      <Hero
        onDonate={scrollToDonate}
        onExplore={scrollToPrograms}
      />

      <Stats />

      <About />

      <Programs
        onDonate={scrollToDonate}
      />

      <Volunteer />

      <DonateForm />

      <ContactForm />
    </main>
  );
}