(function () {
  "use strict";

  /* 1. Mobile Navigation Toggle */
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.querySelectorAll("#nav-links a");

  if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navbar.classList.toggle("mobile-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navbar.classList.remove("mobile-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 2. Scroll Reveal via IntersectionObserver */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }

  /* 3. Copy Email Button with Toast Feedback */
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  const contactEmail = "abhimanyusankhyan4@gmail.com";

  if (copyBtn && toast) {
    copyBtn.addEventListener("click", () => {
      const tempInput = document.createElement("textarea");
      tempInput.value = contactEmail;
      tempInput.style.position = "fixed";
      tempInput.style.opacity = "0";
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand("copy");
        toast.textContent = "Copied: " + contactEmail;
      } catch (err) {
        toast.textContent = "Email: " + contactEmail;
      }
      document.body.removeChild(tempInput);

      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 3200);
    });
  }

  /* 4. Interactive Hero Visual: Mouse Parallax + Particle Constellation */
  const stage = document.getElementById("visual-stage");
  const parallaxScene = document.getElementById("parallax-scene");
  const canvas = document.getElementById("universe-canvas");

  if (!stage || !canvas) return;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const pointer = { x: null, y: null, active: false };
  const particles = [];
  const PARTICLE_COUNT = 44;
  const COLORS = [
    "rgba(56, 189, 248, 0.85)",
    "rgba(129, 140, 248, 0.85)",
    "rgba(251, 191, 36, 0.85)"
  ];

  function resizeCanvas() {
    const rect = stage.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    particles.length = 0;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2 + 1.2,
        color: COLORS[i % COLORS.length]
      });
    }
  }

  stage.addEventListener("mousemove", (e) => {
    const rect = stage.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;

    if (parallaxScene) {
      const normX = (pointer.x / rect.width - 0.5) * 2;
      const normY = (pointer.y / rect.height - 0.5) * 2;
      parallaxScene.style.transform =
        `rotateY(${normX * 7}deg) rotateX(${-normY * 7}deg)`;
    }
  });

  stage.addEventListener("mouseleave", () => {
    pointer.active = false;
    if (parallaxScene) {
      parallaxScene.style.transform = "rotateY(0deg) rotateX(0deg)";
    }
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      if (pointer.active && pointer.x !== null) {
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 1) {
          p.x += (dx / dist) * 0.35;
          p.y += (dy / dist) * 0.35;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 95) {
          const alpha = (1 - dist / 95) * 0.28;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener("load", () => {
    resizeCanvas();
    initParticles();
    animate();
  });

  window.addEventListener("resize", resizeCanvas);
})();
