(() => {
  const TRANSLATIONS = {
    pt: {
      page_title: "North Prime Studios — O futuro do entretenimento digital",
      nav_launch: "Lançamento",
      nav_about: "Estúdio",
      nav_contact: "Contato",
      hero_eyebrow: "NORTE DE MINAS • BRASIL",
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
        "A <strong>North Prime Studios</strong> é um estúdio independente brasileiro forjado no Norte de Minas Gerais. Nascemos com o propósito de construir experiências digitais marcantes, unindo direção visual limpa, performance e sistemas de progressão profundamente viciantes.",
      about_p2:
        "Cada projeto é projetado nos detalhes — do primeiro clique até o endgame — para transformar ideias ambiciosas em mundos onde evoluir sempre compensa.",
      pillar_1_title: "Raiz no Norte de Minas",
      pillar_1_desc:
        "Criatividade independente brasileira pensada para alcançar jogadores no mundo inteiro.",
      pillar_2_title: "Sistemas de Progressão",
      pillar_2_desc:
        "Loops de evolução bem calibrados, metas claras e sensação real de crescimento contínuo.",
      pillar_3_title: "Construído com a Comunidade",
      pillar_3_desc:
        "Desenvolvimento transparente, escuta ativa e atualizações guiadas por quem joga.",
      footer_tagline: "Norte de Minas Gerais, Brasil • northprimestudios.com",
      copy_email: "Copiar e-mail de contato",
      copied_email_btn: "E-mail copiado!",
      copied_toast: "E-mail copiado: contato@northprimestudios.com",
      footer_rights: "© 2026 North Prime Studios. Todos os direitos reservados.",
    },
    en: {
      page_title: "North Prime Studios — The future of digital entertainment",
      nav_launch: "First Release",
      nav_about: "Studio",
      nav_contact: "Contact",
      hero_eyebrow: "NORTH OF MINAS GERAIS • BRAZIL",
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
        "<strong>North Prime Studios</strong> is an independent Brazilian game studio forged in Northern Minas Gerais. We build engaging digital experiences combining clean art direction, performance, and deeply addictive progression systems.",
      about_p2:
        "Every project is engineered down to the details — from the very first click to endgame — turning ambitious ideas into worlds where progression always feels rewarding.",
      pillar_1_title: "Forged in Minas Gerais",
      pillar_1_desc:
        "Independent Brazilian creativity crafted to reach players around the world.",
      pillar_2_title: "Progression Engineering",
      pillar_2_desc:
        "Carefully tuned progression loops, clear milestones, and a genuine sense of growth.",
      pillar_3_title: "Built with Community",
      pillar_3_desc:
        "Transparent development, active listening, and updates shaped by players.",
      footer_tagline: "Northern Minas Gerais, Brazil • northprimestudios.com",
      copy_email: "Copy contact email",
      copied_email_btn: "Email copied!",
      copied_toast: "Email copied: contato@northprimestudios.com",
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
      });
    });

    animateTerminalBar();
    initCopyEmail();
    initReveal();
  });
})();
