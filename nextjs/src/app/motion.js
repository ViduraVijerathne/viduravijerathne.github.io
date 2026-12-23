import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Skill Categories Dataset
const SKILLS_DATA = [
  {
    step: "01 / 06",
    category: "Programming Languages",
    primary: "Java — Primary Language",
    label: "Java / Code",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2997ff" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    tags: [
      { name: "Java (Primary)", primary: true },
      { name: "C" }, { name: "C++" }, { name: "C#" }, { name: "Python" },
      { name: "Dart" }, { name: "JavaScript" }, { name: "TypeScript" }
    ]
  },
  {
    step: "02 / 06",
    category: "Software Development",
    primary: "Full-Stack & Mobile Systems",
    label: "Software Dev",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2997ff" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
    tags: [
      { name: "Spring Boot", primary: true },
      { name: "Java SE / EE" }, { name: "Android SDK" }, { name: "Flutter", primary: true },
      { name: "Next.js" }, { name: "Express.js" }
    ]
  },
  {
    step: "03 / 06",
    category: "Robotics & Embedded Systems",
    primary: "Autonomous Hardware & Firmware",
    label: "Robotics / IoT",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2997ff" stroke-width="2"><rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8" y2="16"></line><line x1="16" y1="16" x2="16" y2="16"></line></svg>`,
    tags: [
      { name: "ROS 2", primary: true },
      { name: "Arduino" }, { name: "ESP32", primary: true }, { name: "Raspberry Pi" },
      { name: "Embedded Programming" }, { name: "Motor Control" }, { name: "Sensors" },
      { name: "Automation" }, { name: "Robotics Software" }
    ]
  },
  {
    step: "04 / 06",
    category: "Databases & Backend",
    primary: "Relational, NoSQL & BaaS",
    label: "Backend & DB",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2997ff" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
    tags: [
      { name: "MySQL", primary: true },
      { name: "PostgreSQL", primary: true },
      { name: "Firebase" }, { name: "Supabase" }, { name: "Appwrite" }
    ]
  },
  {
    step: "05 / 06",
    category: "Engineering Software",
    primary: "CAD Modeling & Simulation",
    label: "CAD & Simulation",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2997ff" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`,
    tags: [
      { name: "MATLAB", primary: true },
      { name: "AutoCAD" },
      { name: "SolidWorks", primary: true }
    ]
  },
  {
    step: "06 / 06",
    category: "Areas of Interest",
    primary: "Multidisciplinary Systems Design",
    label: "Interests & Vision",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2997ff" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    tags: [
      { name: "Robotics", primary: true },
      { name: "Automation" }, { name: "Embedded Systems" }, { name: "Mechanical Engineering" },
      { name: "Electronics" }, { name: "Software Engineering" }, { name: "Intelligent Systems", primary: true },
      { name: "Control Systems" }, { name: "System Design" }
    ]
  }
];

function initAllAnimations() {
  // Wait a tick for fonts/layout to settle before initializing ScrollTrigger
  setTimeout(() => {
    initHeroScrollytelling();
    initWhoIAmScrollytelling();
    initSkillsScrollytelling();
    initNavbarScrollState();
    ScrollTrigger.refresh();
    // Pinning earlier sections changes anchor offsets after the initial page load.
    const target = document.getElementById(location.hash.slice(1));
    if (target?.closest("#projects-section") || target?.matches("#contact, #interactive-lab")) {
      target.scrollIntoView({ behavior: "instant" });
    }
  }, 100);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAllAnimations);
} else {
  initAllAnimations();
}

/**
 * Hero Pinned Scrollytelling Animation Sequence
 */
function initHeroScrollytelling() {
  const pinWrapper = document.getElementById("hero-pin-section");
  const bgImg = document.getElementById("hero-bg-img");
  const storyCard = document.querySelector(".hero-story-card");
  const curtainOverlay = document.getElementById("hero-curtain");

  if (!pinWrapper || !bgImg) return;

  // 2. Master Scroll-Driven Pinning Timeline
  const mm = gsap.matchMedia();

  mm.add("(min-width: 769px)", () => {
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: pinWrapper,
        start: "top top",
        end: "+=150%",
        scrub: 1.0,
        pin: true,
        anticipatePin: 1
      }
    });

    heroTl
      .to(storyCard, { opacity: 0, y: -80, scale: 0.94, duration: 0.3, ease: "power2.in" }, 0)
      .to(bgImg, { scale: 3.5, xPercent: 40, transformOrigin: "left center", duration: 0.8, ease: "power1.inOut" }, 0)
      .to(curtainOverlay, { opacity: 1, duration: 0.2, ease: "power2.in" }, 0.8);
  });

  mm.add("(max-width: 768px)", () => {
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: pinWrapper,
        start: "top top",
        end: "+=100%", // Slightly shorter pin on mobile
        scrub: 1.0,
        pin: true,
        anticipatePin: 1
      }
    });

    heroTl
      .to(storyCard, { opacity: 0, y: -40, scale: 0.96, duration: 0.3, ease: "power2.in" }, 0)
      .to(bgImg, { scale: 1.4, xPercent: 0, transformOrigin: "center center", duration: 0.8, ease: "power1.inOut" }, 0)
      .to(curtainOverlay, { opacity: 1, duration: 0.2, ease: "power2.in" }, 0.8);
  });
}

/**
 * Section 2: Who I Am Scrollytelling Engine with 58-Frame Sequence
 */
function initWhoIAmScrollytelling() {
  const pinWrapper = document.getElementById("who-i-am");
  const canvas = document.getElementById("whoiam-canvas");

  if (!pinWrapper || !canvas) return;

  const ctx = canvas.getContext("2d");
  const frameCount = 58;
  const frames = [];
  const frameObj = { currentFrame: 0 };

  loadFramesNearSection(pinWrapper, "whoiam", frames, frameCount, () => renderCanvasFrame(frameObj.currentFrame));

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    renderCanvasFrame(frameObj.currentFrame);
  }

  function renderCanvasFrame(index) {
    const img = frames[Math.min(index, frameCount - 1)];
    if (!img || !img.complete || !img.naturalWidth) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    let drawW, drawH, drawX, drawY;

    if (canvasRatio > imgRatio) {
      drawW = canvas.width;
      drawH = canvas.width / imgRatio;
      drawX = 0;
      drawY = (canvas.height - drawH) / 2;
    } else {
      drawW = canvas.height * imgRatio;
      drawH = canvas.height;
      drawX = (canvas.width - drawW) / 2;
      drawY = 0;
    }
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  // Story Segments
  const seg1 = document.getElementById("whoiam-segment-1");
  const seg2 = document.getElementById("whoiam-segment-2");
  const seg3 = document.getElementById("whoiam-segment-3");
  const seg4 = document.getElementById("whoiam-segment-4");
  const whiteOutro = document.getElementById("whoiam-white-outro");

  gsap.set([seg1, seg2, seg3, seg4, whiteOutro], { opacity: 0 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: pinWrapper,
      start: "top top",
      end: "+=600%", // Provides ample scroll distance for reading
      scrub: 1.0,
      pin: true,
      anticipatePin: 1
    }
  });

  const totalDuration = 10;

  // Play video smoothly across the whole timeline
  tl.to(frameObj, {
    currentFrame: frameCount - 1,
    roundProps: "currentFrame",
    ease: "none",
    duration: totalDuration,
    onUpdate: () => renderCanvasFrame(frameObj.currentFrame)
  }, 0);

  // Sequentially crossfade segments
  // Seg 1
  tl.fromTo(seg1, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.0 }, 0)
    .to(seg1, { opacity: 0, y: -40, duration: 1.0 }, 1.5);
  // Seg 2
  tl.fromTo(seg2, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.0 }, 2.5)
    .to(seg2, { opacity: 0, y: -40, duration: 1.0 }, 4.0);
  // Seg 3
  tl.fromTo(seg3, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.0 }, 5.0)
    .to(seg3, { opacity: 0, y: -40, duration: 1.0 }, 6.5);
  // Seg 4
  tl.fromTo(seg4, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.0 }, 7.5)
    .to(seg4, { opacity: 0, y: -40, duration: 1.0 }, 8.8);
  // Seg 5 (White Outro fades over the dark canvas to seamlessly exit)
  tl.fromTo(whiteOutro, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 8.0);

  // Letter by letter animation for the goal quote
  const goalQuote = document.querySelector(".whoiam-goal-quote");
  const goalLetters = [];
  if (goalQuote) {
    const text = goalQuote.textContent.trim();
    goalQuote.innerHTML = "";
    text.split("").forEach((char) => {
      if (char === " " || char === "\n" || char === "\r") {
        goalQuote.appendChild(document.createTextNode(char));
      } else {
        const span = document.createElement("span");
        span.textContent = char;
        goalQuote.appendChild(span);
        goalLetters.push(span);
      }
    });
    // The text hides (fades out) letter by letter as the user scrolls to the end of the section
    tl.fromTo(goalLetters, { opacity: 1 }, { opacity: 0.05, duration: 1.0, stagger: 0.02 }, 8.8);
  }
}

/**
 * Section 3: Skills Scrollytelling Engine with Category Cycling
 */
function initSkillsScrollytelling() {
  const pinWrapper = document.getElementById("skills-section");
  const canvas = document.getElementById("skills-canvas");
  if (!pinWrapper || !canvas) return;

  const ctx = canvas.getContext("2d");
  const frameCount = 192;
  const frames = [];
  const frameObj = { currentFrame: 0 };

  loadFramesNearSection(pinWrapper, "section1", frames, frameCount, () => renderCanvasFrame(frameObj.currentFrame));

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    renderCanvasFrame(frameObj.currentFrame);
  }

  function renderCanvasFrame(index) {
    const img = frames[Math.min(index, frameCount - 1)];
    if (!img || !img.complete || !img.naturalWidth) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    let drawW, drawH, drawX, drawY;

    if (canvasRatio > imgRatio) {
      drawW = canvas.width;
      drawH = canvas.width / imgRatio;
      drawX = 0;
      drawY = (canvas.height - drawH) / 2;
    } else {
      drawH = canvas.height;
      drawW = canvas.height * imgRatio;
      drawX = (canvas.width - drawW) / 2;
      drawY = 0;
    }
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  const palmHologram = document.getElementById("palm-hologram");
  const hologramIcon = document.getElementById("hologram-icon");
  const hologramLabel = document.getElementById("hologram-label");
  const categoryCard = document.getElementById("skills-category-card");
  const stepPill = document.getElementById("skills-step-pill");
  const catTitle = document.getElementById("skill-cat-title");
  const primaryBadgeText = document.getElementById("skill-primary-text");
  const tagsContainer = document.getElementById("skills-tags-container");
  const catDots = document.querySelectorAll(".cat-dot");
  const outroCurtain = document.getElementById("skills-curtain");

  let activeCatIndex = -1;

  function updateSkillCategory(index) {
    if (index === activeCatIndex || index < 0 || index >= SKILLS_DATA.length) return;
    activeCatIndex = index;
    const data = SKILLS_DATA[index];

    gsap.to(categoryCard, {
      opacity: 0.7,
      scale: 0.98,
      duration: 0.15,
      onComplete: () => {
        stepPill.textContent = data.step;
        catTitle.textContent = data.category;
        primaryBadgeText.textContent = data.primary;
        hologramLabel.textContent = data.label;
        hologramIcon.innerHTML = data.icon;

        tagsContainer.innerHTML = "";
        data.tags.forEach((tag) => {
          const pill = document.createElement("span");
          pill.className = `skill-tag-pill ${tag.primary ? "tag-primary" : ""}`;
          pill.textContent = tag.name;
          tagsContainer.appendChild(pill);
        });

        catDots.forEach((dot, idx) => {
          dot.classList.toggle("active", idx === index);
        });

        gsap.to(categoryCard, { opacity: 1, scale: 1, duration: 0.2 });
      }
    });
  }

  updateSkillCategory(0);

  gsap.timeline({
    scrollTrigger: {
      trigger: pinWrapper,
      start: "top top",
      end: "+=600%", // Longer duration to read 6 categories comfortably
      scrub: 1.0,
      pin: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        const prog = self.progress;

        // Scrub frames based on early scroll
        const targetFrame = Math.floor(gsap.utils.mapRange(0, 0.25, 0, frameCount - 1, Math.min(prog, 0.25)));
        frameObj.currentFrame = targetFrame;
        renderCanvasFrame(targetFrame);

        if (prog >= 0.23 && prog < 0.9) {
          gsap.to(palmHologram, { opacity: 1, scale: 1, duration: 0.3, overwrite: "auto" });
          gsap.to(categoryCard, { opacity: 1, x: 0, duration: 0.3, overwrite: "auto" });

          // Cycle through categories
          const catProg = gsap.utils.clamp(0, 1, (prog - 0.25) / 0.65);
          const catIdx = Math.min(5, Math.floor(catProg * 6));
          updateSkillCategory(catIdx);
        } else if (prog < 0.20) {
          gsap.to(palmHologram, { opacity: 0, scale: 0.8, duration: 0.2, overwrite: "auto" });
          gsap.to(categoryCard, { opacity: 0, x: 40, duration: 0.2, overwrite: "auto" });
        }

        // Outro Zoom transition
        if (prog >= 0.92) {
          gsap.to(categoryCard, { opacity: 0, x: 50, duration: 0.25, overwrite: "auto" });
          gsap.to(palmHologram, { opacity: 0, scale: 1.4, duration: 0.25, overwrite: "auto" });
          gsap.to(canvas, { scale: 3.5, transformOrigin: "30% 60%", duration: 0.3, overwrite: "auto" });
          gsap.to(outroCurtain, { opacity: 1, duration: 0.25, overwrite: "auto" });
        } else {
          gsap.to(canvas, { scale: 1, duration: 0.2, overwrite: "auto" });
          gsap.to(outroCurtain, { opacity: 0, duration: 0.2, overwrite: "auto" });
        }
      }
    }
  });
}

/**
 * Smooth Navigation & Active Link Highlight
 */
function initNavbarScrollState() {
  const sections = document.querySelectorAll("main > section, .hero-pin-wrapper, .whoiam-pin-wrapper, .skills-pin-wrapper, #contact");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let currentSectionId = "";

    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= 120) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSectionId}`) {
        link.classList.add("active");
      }
    });
  });
}

// Avoid fetching all 250 animation frames when someone visits only the portfolio.
function loadFramesNearSection(section, folder, frames, count, redraw) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    for (let i = 1; i <= count; i++) {
      const img = new Image();
      img.fetchPriority = "low";
      img.onload = () => { if (i === 1 || i === count || i % 6 === 0) redraw(); };
      frames.push(img);
      img.src = '/images/' + folder + '/frames/frame_' + String(i).padStart(3, "0") + '.webp';
    }
  }, { rootMargin: "-12% 0px 50% 0px" });
  observer.observe(section);
}
