(() => {
  const TRANSLATIONS = {
    pt: {
      page_title: "North Prime Studios — O futuro do entretenimento digital",
      nav_launch: "Lançamento",
      nav_about: "Estúdio",
      nav_contact: "Contato",
      hero_eyebrow: "JURAMENTO • NORTE DE MINAS • BRASIL",
      hero_slogan: "O futuro do entretenimento digital, forjado no Norte de Minas.",
      terminal_label: "Código em compilação...",
      hero_cta_primary: "Primeiro Lançamento",
      hero_cta_secondary: "@northprimestudios",
      launch_tag: "01 — PRIMEIRO LANÇAMENTO",
      launch_heading: "Em desenvolvimento",
      game_badge_roblox: "Em breve no Roblox",
      game_badge_genre: "Tycoon • Gestão Esportiva",
      game_lead:
        "Assuma um clube modesto e lidere sua ascensão no cenário nacional — construindo um verdadeiro império dentro e fora de campo.",
      club_caption: "Clube em exibição (prints & vídeos reais in-game)",
      showcase_hint: "Clique nas divisões para evoluir o estádio",
      autoplay_start: "Ver evolução",
      autoplay_stop: "Pausar evolução",
      ladder_caption: "Jornada de ascensão",
      div_d: "Série D",
      div_c: "Série C",
      div_b: "Série B",
      div_a: "Série A",
      div_cont: "Divisão Continental",
      mech_1_title: "Estádio & Expansão",
      mech_1_desc:
        "Amplie arquibancadas, iluminação e setores para transformar sua casa em um caldeirão lotado.",
      mech_2_title: "Centro de Treinamento",
      mech_2_desc:
        "Evolua estruturas técnicas, base e preparação do elenco para encarar divisões cada vez mais fortes.",
      mech_3_title: "Império do Clube",
      mech_3_desc:
        "Escale receita, gestão e prestígio até conquistar a glória máxima na Divisão Continental.",
      game_cta: "Acompanhar novidades no Instagram",
      game_cta_note: "Devlogs, prévias e datas de teste no @northprimestudios",
      about_tag: "02 — SOBRE O ESTÚDIO",
      about_heading: "Independência, identidade e obsessão por progressão.",
      about_p1:
        "A <strong>North Prime Studios</strong> é um estúdio independente brasileiro forjado em Juramento, no Norte de Minas Gerais. Nascemos com o propósito de construir experiências digitais marcantes, unindo direção visual limpa, performance e sistemas de progressão profundamente viciantes.",
      about_p2:
        "Cada projeto é projetado nos detalhes — do primeiro clique até o endgame — para transformar ideias ambiciosas em mundos onde evoluir sempre compensa.",
      studio_loc: "Juramento, Minas Gerais — Brasil",
      pillar_1_title: "Raiz em Juramento, MG",
      pillar_1_desc:
        "Criatividade independente do Norte de Minas pensada para alcançar jogadores no mundo inteiro.",
      pillar_2_title: "Sistemas de Progressão",
      pillar_2_desc:
        "Loops de evolução bem calibrados, metas claras e sensação real de crescimento contínuo.",
      pillar_3_title: "Construído com a Comunidade",
      pillar_3_desc:
        "Desenvolvimento transparente, escuta ativa e atualizações guiadas por quem joga.",
      footer_tagline: "Juramento, Norte de Minas Gerais — Brasil • northprimestudios.com",
      footer_rights: "© 2026 North Prime Studios. Todos os direitos reservados.",
    },
    en: {
      page_title: "North Prime Studios — The future of digital entertainment",
      nav_launch: "First Release",
      nav_about: "Studio",
      nav_contact: "Contact",
      hero_eyebrow: "JURAMENTO • NORTHERN MINAS GERAIS • BRAZIL",
      hero_slogan: "The future of digital entertainment, forged in Northern Minas Gerais.",
      terminal_label: "Compiling code...",
      hero_cta_primary: "First Release",
      hero_cta_secondary: "@northprimestudios",
      launch_tag: "01 — FIRST RELEASE",
      launch_heading: "In development",
      game_badge_roblox: "Coming soon on Roblox",
      game_badge_genre: "Tycoon • Football Management",
      game_lead:
        "Take over a modest Brazilian club and lead its rise to the top — building a true football empire on and off the pitch.",
      club_caption: "Featured club (real in-game screenshots & clips)",
      showcase_hint: "Click divisions to evolve the stadium",
      autoplay_start: "Play evolution",
      autoplay_stop: "Pause evolution",
      ladder_caption: "Progression path",
      div_d: "Série D",
      div_c: "Série C",
      div_b: "Série B",
      div_a: "Série A",
      div_cont: "Continental Division",
      mech_1_title: "Stadium & Expansion",
      mech_1_desc:
        "Expand stands, floodlights, and facilities to turn your home ground into a packed fortress.",
      mech_2_title: "Training Center",
      mech_2_desc:
        "Upgrade technical facilities, youth academy, and squad prep to dominate higher divisions.",
      mech_3_title: "Club Empire",
      mech_3_desc:
        "Scale revenue, management, and prestige all the way to glory in the Continental Division.",
      game_cta: "Follow updates on Instagram",
      game_cta_note: "Devlogs, sneak peeks & playtests on @northprimestudios",
      about_tag: "02 — ABOUT THE STUDIO",
      about_heading: "Independence, identity, and obsession with progression.",
      about_p1:
        "<strong>North Prime Studios</strong> is an independent Brazilian game studio forged in Juramento, Northern Minas Gerais. We build engaging digital experiences combining clean art direction, performance, and deeply addictive progression systems.",
      about_p2:
        "Every project is engineered down to the details — from the very first click to endgame — turning ambitious ideas into worlds where progression always feels rewarding.",
      studio_loc: "Juramento, Minas Gerais — Brazil",
      pillar_1_title: "Roots in Juramento, MG",
      pillar_1_desc:
        "Independent creativity from Northern Minas Gerais crafted to reach players around the world.",
      pillar_2_title: "Progression Engineering",
      pillar_2_desc:
        "Carefully tuned progression loops, clear milestones, and a genuine sense of growth.",
      pillar_3_title: "Built with Community",
      pillar_3_desc:
        "Transparent development, active listening, and updates shaped by players.",
      footer_tagline: "Juramento, Northern Minas Gerais — Brazil • northprimestudios.com",
      footer_rights: "© 2026 North Prime Studios. All rights reserved.",
    },
  };

  let currentLang = "pt";

  function applyLanguage(lang) {
    currentLang = TRANSLATIONS[lang] ? lang : "pt";
    const dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang === "pt" ? "pt-BR" : "en";
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key || !(key in dict)) return;
      if (key === "about_p1") {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    try {
      localStorage.setItem("northprime_lang", currentLang);
    } catch {}
  }

  // ---------- Animated Terminal Bar (0% -> 80%) ----------
  function animateTerminalBar() {
    const barEl = document.getElementById("terminal-bar");
    const pctEl = document.getElementById("terminal-pct");
    if (!barEl || !pctEl) return;

    const totalBlocks = 10;
    const targetPct = 80;
    const targetFilled = 8;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      barEl.textContent = "█".repeat(targetFilled) + "░".repeat(totalBlocks - targetFilled);
      pctEl.textContent = `${targetPct}%`;
      return;
    }

    let step = 0;
    const steps = 16;
    const timer = setInterval(() => {
      step += 1;
      const progress = Math.min(1, step / steps);
      const pct = Math.round(progress * targetPct);
      const filled = Math.min(targetFilled, Math.round((pct / 100) * totalBlocks));
      barEl.textContent = "█".repeat(filled) + "░".repeat(totalBlocks - filled);
      pctEl.textContent = `${pct}%`;
      if (step >= steps) {
        clearInterval(timer);
        barEl.textContent = "█".repeat(targetFilled) + "░".repeat(totalBlocks - targetFilled);
        pctEl.textContent = `${targetPct}%`;
      }
    }, 55);
  }

  // ---------- Toast & Copy Email ----------
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.setAttribute("aria-hidden", "false");
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("visible");
      toast.setAttribute("aria-hidden", "true");
    }, 2600);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    const label = document.getElementById("copy-email-text");
    if (!btn || !label) return;

    const iconCopy = btn.querySelector(".icon-copy");
    const iconCheck = btn.querySelector(".icon-check");
    let resetTimer = null;

    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email") || "contato@northprimestudios.com";
      try {
        await copyToClipboard(email);
        const dict = TRANSLATIONS[currentLang];
        btn.classList.add("copied");
        label.textContent = dict.copied_email_btn;
        iconCopy.classList.add("hidden");
        iconCheck.classList.remove("hidden");
        showToast(dict.copied_toast);

        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          btn.classList.remove("copied");
          label.textContent = TRANSLATIONS[currentLang].copy_email;
          iconCopy.classList.remove("hidden");
          iconCheck.classList.add("hidden");
        }, 2400);
      } catch {
        showToast(email);
      }
    });
  }

  // ---------- Interactive Tycoon Club & Division Showcase ----------
  const CLUBS = {
    "rubro-negro-fc": { name: "Rubro-Negro FC", type: "image" },
    "celeste-fc": { name: "Celeste FC", type: "image" },
    "alvinegro-fc": { name: "Alvinegro FC", type: "image" },
    "alviverde-fc": { name: "Alviverde FC", type: "video" },
    "imortal-fc": { name: "Imortal FC", type: "video" },
    "tricolor-fc": { name: "Tricolor FC", type: "video" },
  };

  const STAGES = [
    { id: "serie-d", i18n: "div_d" },
    { id: "serie-c", i18n: "div_c" },
    { id: "serie-b", i18n: "div_b" },
    { id: "serie-a", i18n: "div_a" },
    { id: "continental", i18n: "div_cont" },
  ];

  let activeClub = "rubro-negro-fc";
  let activeStage = "continental";
  let autoplayTimer = null;

  function preloadClubImages(clubId) {
    const club = CLUBS[clubId];
    if (!club || club.type !== "image") return;
    STAGES.forEach((st) => {
      const pre = new Image();
      pre.src = `assets/tycoon/${clubId}/${st.id}.jpg`;
    });
  }

  function updateStageBadge() {
    const badge = document.getElementById("tycoon-stage-badge");
    if (!badge) return;
    const club = CLUBS[activeClub];
    const stObj = STAGES.find((s) => s.id === activeStage) || STAGES[4];
    const stageLabel = TRANSLATIONS[currentLang][stObj.i18n] || stObj.id;
    const suffix = club.type === "video" ? " • Clip" : "";
    badge.textContent = `${club.name} • ${stageLabel}${suffix}`;
  }

  function renderTycoonMedia() {
    const imgEl = document.getElementById("tycoon-img");
    const vidEl = document.getElementById("tycoon-video");
    const club = CLUBS[activeClub];
    if (!imgEl || !vidEl || !club) return;

    if (club.type === "image") {
      vidEl.pause();
      vidEl.classList.add("hidden");
      vidEl.removeAttribute("src");
      imgEl.classList.remove("hidden");

      const nextSrc = `assets/tycoon/${activeClub}/${activeStage}.jpg`;
      if (!imgEl.getAttribute("src") || !imgEl.getAttribute("src").endsWith(nextSrc)) {
        imgEl.classList.add("is-swapping");
        const loader = new Image();
        loader.onload = () => {
          imgEl.src = nextSrc;
          imgEl.alt = `${club.name} — ${activeStage} — Futebol Brasileiro Tycoon`;
          requestAnimationFrame(() => imgEl.classList.remove("is-swapping"));
        };
        loader.src = nextSrc;
      }
      preloadClubImages(activeClub);
    } else {
      imgEl.classList.add("hidden");
      vidEl.classList.remove("hidden");
      const nextSrc = `assets/tycoon/${activeClub}/${activeStage}.mp4`;
      if (vidEl.getAttribute("src") !== nextSrc) {
        vidEl.src = nextSrc;
        vidEl.load();
        vidEl.play().catch(() => {});
      }
    }

    document.querySelectorAll(".club-btn").forEach((btn) => {
      const isAct = btn.getAttribute("data-club") === activeClub;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });

    document.querySelectorAll(".div-step[data-stage]").forEach((btn) => {
      const isAct = btn.getAttribute("data-stage") === activeStage;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });

    updateStageBadge();
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
    const btn = document.getElementById("tycoon-autoplay-btn");
    const icon = document.getElementById("tycoon-autoplay-icon");
    const text = document.getElementById("tycoon-autoplay-text");
    if (btn) {
      btn.classList.remove("playing");
      btn.setAttribute("aria-pressed", "false");
    }
    if (icon) icon.textContent = "▶";
    if (text) text.textContent = TRANSLATIONS[currentLang].autoplay_start;
  }

  function startAutoplay() {
    stopAutoplay();
    const club = CLUBS[activeClub];
    const intervalMs = club && club.type === "video" ? 4200 : 1450;

    // Start from Série D so the user watches the full evolution
    activeStage = "serie-d";
    renderTycoonMedia();

    const btn = document.getElementById("tycoon-autoplay-btn");
    const icon = document.getElementById("tycoon-autoplay-icon");
    const text = document.getElementById("tycoon-autoplay-text");
    if (btn) {
      btn.classList.add("playing");
      btn.setAttribute("aria-pressed", "true");
    }
    if (icon) icon.textContent = "❚❚";
    if (text) text.textContent = TRANSLATIONS[currentLang].autoplay_stop;

    autoplayTimer = setInterval(() => {
      const idx = STAGES.findIndex((s) => s.id === activeStage);
      const nextIdx = (idx + 1) % STAGES.length;
      activeStage = STAGES[nextIdx].id;
      renderTycoonMedia();
    }, intervalMs);
  }

  function initTycoonShowcase() {
    document.querySelectorAll(".club-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const clubId = btn.getAttribute("data-club");
        if (!clubId || !CLUBS[clubId]) return;
        const wasPlaying = Boolean(autoplayTimer);
        stopAutoplay();
        activeClub = clubId;
        renderTycoonMedia();
        if (wasPlaying) startAutoplay();
      });
    });

    document.querySelectorAll(".div-step[data-stage]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const st = btn.getAttribute("data-stage");
        if (!st) return;
        stopAutoplay();
        activeStage = st;
        renderTycoonMedia();
      });
    });

    const playBtn = document.getElementById("tycoon-autoplay-btn");
    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (autoplayTimer) stopAutoplay();
        else startAutoplay();
      });
    }

    renderTycoonMedia();
  }

  // ---------- Scroll Reveal ----------
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    items.forEach((el) => observer.observe(el));
  }

  // ---------- Boot ----------
  document.addEventListener("DOMContentLoaded", () => {
    let savedLang = "pt";
    try {
      const stored = localStorage.getItem("northprime_lang");
      if (stored === "en" || stored === "pt") savedLang = stored;
    } catch {}

    applyLanguage(savedLang);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang"));
        updateStageBadge();
        const text = document.getElementById("tycoon-autoplay-text");
        if (text) {
          text.textContent = autoplayTimer
            ? TRANSLATIONS[currentLang].autoplay_stop
            : TRANSLATIONS[currentLang].autoplay_start;
        }
      });
    });

    animateTerminalBar();
    initCopyEmail();
    initTycoonShowcase();
    initReveal();
  });
})();
