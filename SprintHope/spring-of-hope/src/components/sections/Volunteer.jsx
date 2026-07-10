import { motion } from "framer-motion";
import { HandHelping, Users, Clock, Heart } from "lucide-react";
import { Button } from "../ui/button";

export default function Volunteer() {
  const benefits = [
    {
      title: "Community Impact",
      desc: "Directly contribute to projects that improve lives and empower communities.",
      icon: <Users className="w-6 h-6 text-emerald-600" />,
    },
    {
      title: "Skill Sharing",
      desc: "Use your professional expertise to help us build better systems and programs.",
      icon: <HandHelping className="w-6 h-6 text-blue-600" />,
    },
    {
      title: "Flexible Options",
      desc: "From one-time events to long-term commitments, we have roles for everyone.",
      icon: <Clock className="w-6 h-6 text-amber-600" />,
    },
    {
      title: "Global Network",
      desc: "Join a diverse community of passionate individuals from around the world.",
      icon: <Heart className="w-6 h-6 text-rose-600" />,
    },
  ];

  return (
    <section id="volunteer" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">
              Be the Change
            </h2>

            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Join Our Global Team of{" "}
              <span className="text-emerald-600">Change-Makers</span>
            </h3>

            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Our volunteers are the backbone of Springs of Hope. Whether
              you're a student, a professional, or a retiree, your time and
              talents can help us reach more people in need.
            </p>

            <div className="grid sm:grid-cols-2 gap-8 mb-10">
              {benefits.map((benefit, index) => (
                <div key={index}>
                  <div className="bg-slate-50 p-3 rounded-xl w-fit mb-3">
                    {benefit.icon}
                  </div>

                  <h4 className="font-bold text-slate-900 mb-2">
                    {benefit.title}
                  </h4>

                  <p className="text-slate-500 text-sm leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              ))}
            </div>

            <Button className="bg-slate-900 hover:bg-slate-800 text-white px-8 h-14 rounded-2xl text-lg font-bold">
              Become a Volunteer
            </Button>
          </div>

          <div className="lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-[3rem] overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a"
                alt="Volunteers working"
                className="w-full h-[600px] object-cover"
              />
            </motion.div>

            <div className="absolute -top-6 -right-6 bg-white p-6 rounded-3xl shadow-xl hidden md:block max-w-[220px]">
              <div className="flex -space-x-3 mb-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white overflow-hidden"
                  >
                    <img
                      src={`https://i.pravatar.cc/150?u=${i}`}
                      alt="Volunteer"
                    />
                  </div>
                ))}

                <div className="w-10 h-10 rounded-full border-2 border-white bg-emerald-500 flex items-center justify-center text-white text-xs font-bold">
                  +1k
                </div>
              </div>

              <p className="text-xs font-bold text-slate-900">
                Join our growing volunteer network today!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}