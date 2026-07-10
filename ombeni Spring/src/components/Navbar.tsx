import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Heart, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const navigation = [
  {
    name: "About Us",
    children: [
      { name: "Our Story", href: "/about/history" },
      { name: "Mission & Vision", href: "/about/mission" },
      { name: "Our Team", href: "/about/team" },
    ],
  },
  {
    name: "What We Do",
    children: [
      { name: "Education & Mentorship", href: "/what-we-do/education" },
      { name: "Livelihood & Economic Empowerment", href: "/what-we-do/livelihood" },
      { name: "MHPSS & Peace Building", href: "/what-we-do/mhpss" },
      { name: "Environment & Climate Resilience", href: "/what-we-do/environment" },
    ],
  },
  {
    name: "Our Impact",
    children: [
      { name: "Impact Stats", href: "/impact/stats" },
      { name: "Success Stories", href: "/impact/stories" },
      { name: "Annual Reports", href: "/impact/reports" },
    ],
  },
  {
    name: "Get Involved",
    children: [
      { name: "Ways to Give", href: "/involved/donate" },
      { name: "Volunteer", href: "/involved/volunteer" },
      { name: "Partner With Us", href: "/involved/partner" },
    ],
  },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isTransparent = location.pathname === "/" && !scrolled;

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
        scrolled 
          ? "bg-white/80 backdrop-blur-md shadow-md border-b border-slate-200/50 py-3" 
          : "bg-transparent py-5",
        !isTransparent && "bg-white border-b border-slate-100 shadow-sm"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Brand Section */}
          <Link
            to="/"
            className="flex items-center gap-3 group transition-transform active:scale-95"
          >
            <div className="bg-emerald-600 p-2 rounded-xl group-hover:rotate-6 group-hover:scale-105 transition-all duration-300 shadow-sm shadow-emerald-600/20">
              <Heart className="w-5 h-5 text-white" fill="currentColor" />
            </div>
            <span className={cn(
              "text-xl font-bold tracking-tight transition-colors duration-300",
              (scrolled || !isTransparent) ? "text-slate-900" : "text-white"
            )}>
              Springs of <span className="text-emerald-500 group-hover:text-emerald-600 transition-colors">Hope</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            <NavLink
              to="/"
              className={({ isActive }) => cn(
                "text-sm font-medium px-3 py-2 rounded-lg transition-all duration-200 hover:bg-slate-100/50 hover:text-emerald-600",
                isActive 
                  ? "text-emerald-600 font-semibold bg-emerald-50/60" 
                  : (scrolled || !isTransparent) ? "text-slate-600" : "text-white/90 hover:bg-white/10"
              )}
            >
              Home
            </NavLink>

            {navigation.map((item) => (
              <DropdownMenu key={item.name}>
                <DropdownMenuTrigger className={cn(
                  "flex items-center gap-1 text-sm font-medium px-3 py-2 rounded-lg transition-all duration-200 hover:bg-slate-100/50 hover:text-emerald-600 outline-none data-[state=open]:bg-slate-100/80 data-[state=open]:text-emerald-600",
                  (scrolled || !isTransparent) ? "text-slate-600" : "text-white/90 hover:bg-white/10"
                )}>
                  {item.name}
                  <ChevronDown className="w-4 h-4 opacity-70 transition-transform duration-200 data-[state=open]:rotate-180" />
                </DropdownMenuTrigger>
                <DropdownMenuContent 
                  align="start" 
                  className="w-64 p-1.5 rounded-xl border border-slate-100 shadow-xl bg-white/95 backdrop-blur-sm animate-in fade-in-50 zoom-in-95 duration-150"
                >
                  {item.children.map((child) => (
                    <DropdownMenuItem key={child.name} asChild className="rounded-lg cursor-pointer focus:bg-emerald-50 focus:text-emerald-700 transition-colors">
                      <Link to={child.href} className="w-full px-2 py-2 text-sm font-medium text-slate-700">
                        {child.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ))}

            <NavLink
              to="/contact"
              className={({ isActive }) => cn(
                "text-sm font-medium px-3 py-2 rounded-lg transition-all duration-200 hover:bg-slate-100/50 hover:text-emerald-600",
                isActive 
                  ? "text-emerald-600 font-semibold bg-emerald-50/60" 
                  : (scrolled || !isTransparent) ? "text-slate-600" : "text-white/90 hover:bg-white/10"
              )}
            >
              Contact
            </NavLink>

            {/* Call to Action Button */}
            <Button
              asChild
              className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-5 font-medium shadow-md shadow-emerald-600/10 hover:shadow-lg hover:shadow-emerald-600/20 active:scale-98 transition-all ml-4"
            >
              <Link to="/involved/donate">Support Our Mission</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            className={cn(
              "lg:hidden p-2.5 rounded-xl transition-all active:scale-95 hover:bg-slate-100/50",
              (scrolled || !isTransparent) ? "text-slate-700 hover:bg-slate-100" : "text-white hover:bg-white/10"
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Dropdown Panel */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto animate-in slide-in-from-top-5 fade-in duration-300 ease-out">
          <div className="flex flex-col p-4 gap-1.5 bg-slate-50/50">
            <NavLink
              to="/"
              className={({ isActive }) => cn(
                "text-base font-medium px-4 py-2.5 rounded-xl transition-colors",
                isActive ? "bg-emerald-50 text-emerald-600 font-semibold" : "text-slate-700 hover:bg-slate-100"
              )}
            >
              Home
            </NavLink>

            {navigation.map((item) => (
              <div key={item.name} className="mt-2 space-y-1">
                <div className="px-4 py-1 text-xs font-semibold text-slate-400 uppercase tracking-wider select-none">
                  {item.name}
                </div>
                {item.children.map((child) => (
                  <NavLink
                    key={child.name}
                    to={child.href}
                    className={({ isActive }) => cn(
                      "block text-base font-medium px-6 py-2.5 rounded-xl transition-colors",
                      isActive ? "bg-emerald-50 text-emerald-600 font-semibold" : "text-slate-600 hover:bg-slate-100"
                    )}
                  >
                    {child.name}
                  </NavLink>
                ))}
              </div>
            ))}

            <NavLink
              to="/contact"
              className={({ isActive }) => cn(
                "text-base font-medium px-4 py-2.5 rounded-xl transition-colors mt-2",
                isActive ? "bg-emerald-50 text-emerald-600 font-semibold" : "text-slate-700 hover:bg-slate-100"
              )}
            >
              Contact
            </NavLink>

            <Button
              asChild
              className="bg-emerald-600 hover:bg-emerald-700 text-white w-full rounded-xl py-6 font-semibold shadow-md shadow-emerald-600/10 mt-5 mb-2"
            >
              <Link to="/involved/donate">Support Our Mission</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}