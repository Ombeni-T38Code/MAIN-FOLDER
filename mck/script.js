// SPA-like navigation: show only clicked section, with accessibility focus & hash support.

(function () {
  const navLinks = document.querySelectorAll('.nav-link');
  const navButtons = document.querySelectorAll('[data-nav]'); // brand, CTAs, footer links
  const pages = document.querySelectorAll('.page');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navList = document.querySelector('.nav-list');

  function showPage(id, push = true) {
    pages.forEach(p => {
      if (p.id === id) {
        p.classList.add('active');
        p.hidden = false;
        p.setAttribute('tabindex','-1');
        // move focus for screen readers
        p.focus({preventScroll:true});
      } else {
        p.classList.remove('active');
        p.hidden = true;
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('data-nav') === id);
    });

    if (push) {
      history.replaceState(null, '', '#' + id);
    }
  }

  // initial: from hash or home
  // const initial = location.hash ? location.hash.replace('#', '') : (document.body.getAttribute('data-page') || 'home');
  // showPage(initial, false);

  // click handlers on nav links and any element with data-nav
  navButtons.forEach(btn => {
    btn.addEventListener('click', function (e) {
      const target = this.getAttribute('data-nav');
      if (!target) return;
      showPage(target);
      if (window.innerWidth < 880 && navList) {
        navList.style.display = 'none';
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
      e.preventDefault();
    });
  });

//   // mobile toggle
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const visible = navList.style.display === 'flex' || navList.style.display === '';
      if (!visible) {
        navList.style.display = 'flex';
        mobileToggle.setAttribute('aria-expanded', 'true');
      } else {
        navList.style.display = 'none';
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  // contact form demo
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      alert('Thank you — your message has been sent (demo).');
      contactForm.reset();
      showPage('home');
    });
  }

  // small helpers for event actions (RSVP/Join)
  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.getAttribute('data-action');
    if (action === 'rsvp' || action === 'join') {
      alert('Thanks — we recorded your interest (demo). Please contact us for details.');
    }
  });

  // set footer year
  const y = new Date().getFullYear();
  const el = document.getElementById('year');
  if (el) el.textContent = y;
})();



// Reveal pillars on scroll
document.addEventListener("scroll", function () {
  const pillars = document.querySelectorAll(".pillar");
  const windowHeight = window.innerHeight;

  pillars.forEach(pillar => {
    const position = pillar.getBoundingClientRect().top;
    if (position < windowHeight - 100) {
      pillar.classList.add("reveal");
    }
  });
});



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



document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("donation-modal");
  const mpesa = document.getElementById("mpesa-panel");
  const bank = document.getElementById("bank-panel");
  const feedback = document.getElementById("donation-feedback");

  // Openers
  document.querySelectorAll('[href="#donate"]').forEach(btn =>
    btn.addEventListener("click", e => {
      e.preventDefault();
      modal.setAttribute("aria-hidden", "false");
    })
  );
  document.querySelectorAll('[href="#mpesa"]').forEach(btn =>
    btn.addEventListener("click", e => {
      e.preventDefault();
      mpesa.setAttribute("aria-hidden", "false");
    })
  );
  document.querySelectorAll('[href="#bank"]').forEach(btn =>
    btn.addEventListener("click", e => {
      e.preventDefault();
      bank.setAttribute("aria-hidden", "false");
    })
  );

  // Closers
  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", () => {
      [modal, mpesa, bank].forEach(panel =>
        panel.setAttribute("aria-hidden", "true")
      );
    });
  });

  // Copy to clipboard
  document.querySelectorAll(".copy-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = document.querySelector(btn.dataset.copy);
      if (target) {
        navigator.clipboard.writeText(target.textContent).then(() => {
          btn.textContent = "Copied!";
          setTimeout(() => (btn.textContent = "Copy"), 1500);
        });
      }
    });
  });

  // Donation form
  document.getElementById("donation-form").addEventListener("submit", e => {
    e.preventDefault();
    feedback.textContent = "🙏 Thank you for your generosity! Redirecting...";
    feedback.style.color = "green";
    setTimeout(() => {
      modal.setAttribute("aria-hidden", "true");
      e.target.reset();
      feedback.textContent = "";
    }, 2000);
  });
});


(() => {
  const partnerBtn = document.getElementById('partner-btn');
  const partnerModal = document.getElementById('partner-modal');
  const closeEls = partnerModal.querySelectorAll('[data-close]');
  const form = document.getElementById('partner-form');
  const feedback = document.getElementById('partner-feedback');

  // Open modal
  partnerBtn.addEventListener('click', e => {
    e.preventDefault();
    partnerModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });

  // Close modal
  closeEls.forEach(el => el.addEventListener('click', () => {
    partnerModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }));

  // Form submission
  form.addEventListener('submit', e => {
    e.preventDefault();
    feedback.textContent = "Sending...";
    feedback.style.color = "var(--muted)";

    const data = Object.fromEntries(new FormData(form));

    // Simulated success — replace with real backend call
    setTimeout(() => {
      feedback.style.color = "var(--success)";
      feedback.textContent = `Thank you ${data.name}! We’ll be in touch soon.`;
      form.reset();
      setTimeout(() => {
        partnerModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }, 1800);
    }, 1200);
  });

  // Close with ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && partnerModal.getAttribute('aria-hidden') === 'false') {
      partnerModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });
})();