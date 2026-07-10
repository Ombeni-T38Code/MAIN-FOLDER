const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const dropdowns = document.querySelectorAll(".dropdown");

// Toggle nav
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.innerHTML = navLinks.classList.contains("active")
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

// Toggle dropdowns on click (with auto-close)
dropdowns.forEach(dropdown => {
  const link = dropdown.querySelector("a");

  link.addEventListener("click", (e) => {
    e.preventDefault();

    // close all other dropdowns
    dropdowns.forEach(d => {
      if (d !== dropdown) {
        d.classList.remove("active");
      }
    });

    // toggle current dropdown
    dropdown.classList.toggle("active");
  });
});

// Close dropdown if clicked outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".dropdown") && !e.target.closest("#menu-toggle")) {
    dropdowns.forEach(d => d.classList.remove("active"));
  }
});

 // Handle dropdown menu clicks
  document.querySelectorAll('.dropdown-menu a').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const target = this.getAttribute('href').substring(1);

      // hide all
      document.querySelectorAll('.home-section').forEach(sec => sec.classList.remove('active'));

      // show clicked
      document.getElementById(target).classList.add('active');
    });
  });

  // Handle CTA button clicks (inside Welcome)
  document.querySelectorAll('.welcome-cta a').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const target = this.getAttribute('href').substring(1);

      // hide all
      document.querySelectorAll('.home-section').forEach(sec => sec.classList.remove('active'));

      // show clicked
      document.getElementById(target).classList.add('active');
    });
  });
  
 // Select all dropdown links
  const links = document.querySelectorAll('.dropdown-menu a');
  const sections = document.querySelectorAll('.about-section');

  links.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault(); // prevent default anchor behavior

      const targetId = this.getAttribute('data-target');

      // Hide all sections
      sections.forEach(sec => sec.classList.remove('active'));

      // Show only the target section
      const targetSection = document.getElementById(targetId);
      if(targetSection) targetSection.classList.add('active');
    });
  });

  // Optional: show Mission by default
  document.getElementById('mission').classList.add('active');


  document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".stat h2");
  const speed = 150; // lower = faster

  const startCounting = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = Math.ceil(target / speed);

        if (count < target) {
          counter.innerText = count + increment;
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  };

  // Trigger when stats are visible
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounting();
        observer.disconnect(); // run only once
      }
    });
  }, { threshold: 0.5 });

  observer.observe(document.querySelector(".impact-stats"));
});

