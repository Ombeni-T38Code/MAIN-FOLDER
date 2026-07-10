import { motion } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Leaf,
  Music,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const programs = [
  {
    id: "livelihood",
    title: "Livelihood & Economic Empowerment",
    description:
      "Empowering families to achieve economic independence through grassroots entrepreneurship, VSLA, vocational training, and poultry projects.",
    icon: <Briefcase className="w-8 h-8 text-blue-600" />,
    image:
      "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/livelihood-tailoring-e8b18e47-1781853889124.webp",
    color: "bg-blue-500",
    stats: "Income Generation",
    href: "/what-we-do/livelihood",
  },
  {
    id: "mhpss",
    title: "MHPSS & Peace Building",
    description:
      "Promoting deep healing and emotional wellbeing through professional counseling, music integration, play therapy, and community engagement.",
    icon: <Music className="w-8 h-8 text-rose-600" />,
    image:
      "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/mhpss-music-art-04eb6053-1781853889097.webp",
    color: "bg-rose-500",
    stats: "Communal Trust",
    href: "/what-we-do/mhpss",
  },
  {
    id: "environment",
    title: "Environment & Climate Resilience",
    description:
      "Focused on large-scale tree planting, community water conservation, waste recycling, and institutional environmental education.",
    icon: <Leaf className="w-8 h-8 text-emerald-600" />,
    image:
      "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/environment-afforestation-a8d45146-1781853888360.webp",
    color: "bg-emerald-500",
    stats: "Green Future",
    href: "/what-we-do/environment",
  },
  {
    id: "education",
    title: "Education & Mentorship Support",
    description:
      "Improving access to quality education through customized learning support, academic tutoring, and inspirational mentorship programs.",
    icon: <GraduationCap className="w-8 h-8 text-amber-600" />,
    image:
      "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/education-mentorship-da8ff39a-1781853888568.webp",
    color: "bg-amber-500",
    stats: "Next Gen Leaders",
    href: "/what-we-do/education",
  },
];

export function Programs({ onDonate }) {
  return (
    <section id="programs" className="py-24 bg-slate-50">
      {/* Your existing JSX remains unchanged */}
    </section>
  );
}

export default Programs;