
  import { useEffect, useRef, useState } from "react";
  import { NavLink, Link } from "react-router-dom";
  import { auth, signOut } from "../../firebase";
  import MenuIcon from "../../assets/svgs/layout/menu.svg";
  import Logo from "../../assets/brand/logo.png";
  import "./Navbar.scss";

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/events", label: "Events" },
    { to: "/sermons", label: "Sermons" },
    { to: "/ministries", label: "Ministries" },
    { to: "/giving", label: "Give" },
    { to: "/resources", label: "Resources" },
    { to: "/contact", label: "Contact" },
  ];

  function NavLinks({ onClick, mobile = false }) {
    return (
      <>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={onClick}
            className={({ isActive }) =>
              `${mobile ? "navbar__mobile-link" : "navbar__link"} ${isActive ? "is-active" : ""}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </>
    );
  }

  function MobileMenu() {
    const [open, setOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
      const handleOutsideClick = (event) => {
        if (menuRef.current && !menuRef.current.contains(event.target)) {
          setOpen(false);
        }
      };

      document.addEventListener("mousedown", handleOutsideClick);
      return () =>
        document.removeEventListener("mousedown", handleOutsideClick);
    }, []);

    return (
      <div className="navbar__mobile-wrap" ref={menuRef}>
        <button
          type="button"
          className="navbar__toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <img src={MenuIcon} alt="Menu Icon" />
        </button>

        {open && (
          <nav className="navbar__mobile">
            <div className="navbar__mobile-panel">
              <NavLinks onClick={() => setOpen(false)} mobile />
              <Link
                to="/plan-a-visit"
                className="navbar__mobile-visit"
                onClick={() => setOpen(false)}
              >
                Plan a Visit
              </Link>
            </div>
          </nav>
        )}
      </div>
    );
  }

  export default function Navbar({ user }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef(null);

    const profileInitial = (
      user?.displayName ||
      user?.email ||
      "U"
    )
      .trim()
      .charAt(0)
      .toUpperCase();

    useEffect(() => {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 12);
      };

      handleScroll();
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
      const handleOutsideClick = (event) => {
        if (profileRef.current && !profileRef.current.contains(event.target)) {
          setProfileOpen(false);
        }
      };

      document.addEventListener("mousedown", handleOutsideClick);
      return () =>
        document.removeEventListener("mousedown", handleOutsideClick);
    }, []);

    const handleLogout = async () => {
      try {
        await signOut(auth);
        setProfileOpen(false);
      } catch (error) {
        console.error("Logout failed:", error);
      }
    };

    return (
      <header className={`navbar ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="navbar__wrap">
          <div className="navbar__panel">
            <Link
              to="/"
              className="navbar__brand"
              aria-label="The Methodist Church Home"
            >
              <span className="navbar__brand-icon">
                <img src={Logo} alt="" className="navbar__logo" />
              </span>
              <span>
                <span className="navbar__brand-name">The Methodist Church</span>
                <span className="navbar__brand-subtitle">Kenya Synod</span>
              </span>
            </Link>

            <nav className="navbar__links" aria-label="Primary navigation">
              <div className="navbar__links-list">
                <NavLinks />
              </div>
              <Link to="/plan-a-visit" className="navbar__visit">
                Plan a Visit
              </Link>
            </nav>

            <div className="navbar__actions">
              <MobileMenu />

              <div className="navbar__profile-wrap" ref={profileRef}>
                <button
                  type="button"
                  className="navbar__profile"
                  aria-label="Open profile menu"
                  aria-expanded={profileOpen}
                  title={user?.displayName || user?.email || "User"}
                  onClick={() => setProfileOpen((prev) => !prev)}
                >
                  {user?.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt="Profile"
                      className="navbar__profile-image"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="navbar__profile-fallback">
                      {profileInitial}
                    </span>
                  )}
                </button>

                {profileOpen && (
                  <div className="navbar__profile-menu">
                    <div className="navbar__profile-meta">
                      <strong>{user?.displayName || "User"}</strong>
                      <span>{user?.email}</span>
                    </div>

                    <button
                      type="button"
                      className="navbar__logout"
                      onClick={handleLogout}
                    >
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>
    );
  }
