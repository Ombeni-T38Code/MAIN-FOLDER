import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Heart, ChevronDown } from "lucide-react";
import styles from "./Navbar.module.css";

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
      {
        name: "Education & Mentorship",
        href: "/what-we-do/education",
      },
      {
        name: "Livelihood & Economic Empowerment",
        href: "/what-we-do/livelihood",
      },
      {
        name: "MHPSS & Peace Building",
        href: "/what-we-do/mhpss",
      },
      {
        name: "Environment & Climate Resilience",
        href: "/what-we-do/environment",
      },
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

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const transparent = location.pathname === "/" && !scrolled;

  return (
    <nav
      className={`${styles.navbar} ${
        transparent ? styles.transparent : styles.scrolled
      }`}
    >
      <div className={styles.container}>
        {/* Logo */}

        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <Heart fill="currentColor" />
          </div>

          <span
            className={`${styles.logoText} ${
              transparent ? styles.whiteText : ""
            }`}
          >
            Springs of <span>Hope</span>
          </span>
        </Link>

        {/* Desktop */}

        <div className={styles.desktopMenu}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${styles.navLink} ${
                isActive ? styles.active : ""
              } ${transparent ? styles.whiteLink : ""}`
            }
          >
            Home
          </NavLink>

          {navigation.map((item, index) => (
            <div
              key={item.name}
              className={styles.dropdown}
              onMouseEnter={() => setOpenDropdown(index)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className={`${styles.dropdownButton} ${
                  transparent ? styles.whiteLink : ""
                }`}
              >
                {item.name}

                <ChevronDown
                  size={18}
                  className={`${styles.arrow} ${
                    openDropdown === index ? styles.rotate : ""
                  }`}
                />
              </button>

              <div
                className={`${styles.dropdownMenu} ${
                  openDropdown === index ? styles.show : ""
                }`}
              >
                {item.children.map((child) => (
                  <NavLink
                    key={child.name}
                    to={child.href}
                    className={styles.dropdownItem}
                  >
                    {child.name}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `${styles.navLink} ${
                isActive ? styles.active : ""
              } ${transparent ? styles.whiteLink : ""}`
            }
          >
            Contact
          </NavLink>

          <Link to="/involved/donate" className={styles.cta}>
            Support Our Mission
          </Link>
        </div>

        {/* Mobile */}

        <button
          className={styles.mobileButton}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}

      <div
        className={`${styles.mobileMenu} ${
          mobileOpen ? styles.mobileOpen : ""
        }`}
      >
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${styles.mobileLink} ${isActive ? styles.active : ""}`
          }
        >
          Home
        </NavLink>

        {navigation.map((item) => (
          <div key={item.name} className={styles.mobileSection}>
            <h4>{item.name}</h4>

            {item.children.map((child) => (
              <NavLink
                key={child.name}
                to={child.href}
                className={({ isActive }) =>
                  `${styles.mobileChild} ${
                    isActive ? styles.active : ""
                  }`
                }
              >
                {child.name}
              </NavLink>
            ))}
          </div>
        ))}

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `${styles.mobileLink} ${isActive ? styles.active : ""}`
          }
        >
          Contact
        </NavLink>

        <Link
          to="/involved/donate"
          className={styles.mobileDonate}
        >
          Support Our Mission
        </Link>
      </div>
    </nav>
  );
}