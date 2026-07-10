import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { About } from "@/components/sections/About";
import { Programs } from "@/components/sections/Programs";
import { Volunteer } from "@/components/sections/Volunteer";
import { DonateForm } from "@/components/sections/DonateForm";
import { ContactForm } from "@/components/sections/ContactForm";

export default function Home() {
  return (
    <>
      <Hero 
        onDonate={() => document.getElementById('donate')?.scrollIntoView({ behavior: 'smooth' })} 
        onExplore={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })} 
      />
      <Stats />
      <About />
      <Programs onDonate={() => document.getElementById('donate')?.scrollIntoView({ behavior: 'smooth' })} />
      <Volunteer />
      <DonateForm />
      <ContactForm />
    </>
  );
}
