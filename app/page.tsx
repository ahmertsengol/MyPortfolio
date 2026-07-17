"use client";

import { useEffect, useState } from "react";

type Language = "en" | "tr";

const copy = {
  en: {
    role: "SOFTWARE ENGINEER · RESEARCH PROJECT LEAD",
    nav: ["Work", "Research", "Experience", "Contact"],
    hero: {
      first: "Backend systems,",
      accent: "AI engineering,",
      last: "and production automation.",
      intro:
        "I build dependable software where research meets production—from measurable AI systems to open-source developer tools and self-hosted infrastructure.",
      work: "View selected work",
      cv: "Download CV",
    },
    proofTitle: "Evidence, not adjectives",
    proof: [
      ["01", "TÜBİTAK 2209-B", "Funded research project lead"],
      ["02", "GenAI-Bench", "Autonomous model evaluation platform"],
      ["03", "confkit", "Open-source Go configuration contracts"],
      ["04", "Production systems", "Docker, CI/CD and observability"],
    ],
    workLabel: "SELECTED WORK / 2023—2026",
    workTitle: "Systems designed to survive contact with production.",
    workIntro:
      "A focused selection of research platforms, developer tooling, and operational software—built around measurable outcomes and maintainable systems.",
    projects: [
      {
        index: "01",
        type: "RESEARCH · AI EVALUATION",
        title: "GenAI-Bench",
        description:
          "An autonomous platform that maps websites, orchestrates multiple LLMs in parallel, runs generated tests inside isolated containers, and scores results across five weighted metrics.",
        meta: "Next.js · Express · Firecrawl · Redis · Docker · Playwright · GPT-4 · Gemini · DeepSeek",
        note: "TÜBİTAK 2209-B funded · Principal investigator",
        href: "#research",
        link: "Read the research brief",
      },
      {
        index: "02",
        type: "OPEN SOURCE · GO",
        title: "confkit",
        description:
          "Typed, validated and secret-safe configuration contracts for Go services. It moves configuration failures to startup and keeps generated documentation in sync with code.",
        meta: "Go · Generics · Validation · Secret redaction · CI",
        note: "Published as an open-source library",
        href: "https://github.com/ahmertsengol/confkit",
        link: "View on GitHub",
      },
      {
        index: "03",
        type: "PRODUCTION SOFTWARE · HEALTHCARE",
        title: "Riva Clinic Automation",
        description:
          "A production system for a veterinary clinic covering patient records, appointments, vaccinations and billing, with automated container delivery and updates.",
        meta: "Django · PostgreSQL · Docker · GHCR · Watchtower",
        note: "Built for a real operating business",
        href: "https://github.com/ahmertsengol/riva-otomasyon",
        link: "View on GitHub",
      },
      {
        index: "04",
        type: "COMPUTER VISION · EDGE AI",
        title: "TrackSense",
        description:
          "A hybrid vision assistant combining local ONNX object detection with a vision-language model for real-time labeling and contextual scene descriptions.",
        meta: "Python · ONNX YOLO · Vision-language models",
        note: "Local-first inference with model-assisted context",
        href: "https://github.com/ahmertsengol/TrackSense",
        link: "View on GitHub",
      },
    ],
    researchLabel: "RESEARCH / CURRENT",
    researchTitle: "Making AI systems comparable, observable, and harder to fool.",
    researchBody:
      "GenAI-Bench treats model evaluation as an engineering system—not a leaderboard screenshot. Each model receives the same task, runs in an isolated environment, and is evaluated across success rate, test volume, execution time, selector coverage, and cost/token usage.",
    researchQuote:
      "The goal is not to ask which model sounds smartest. It is to measure which system performs reliably under the same constraints.",
    researchPoints: [
      ["Parallel orchestration", "Multiple LLM providers run through a shared, fault-tolerant evaluation pipeline."],
      ["Isolated execution", "Generated tests run in Docker containers instead of trusting model-produced code."],
      ["Operational resilience", "Circuit breakers, rate limiting, retries and observability are built into the architecture."],
      ["Research output", "An IEEE-format paper documents the platform, evaluation design and results."],
    ],
    experienceLabel: "EXPERIENCE / PRACTICE",
    experienceTitle: "Research depth with production habits.",
    experienceIntro:
      "I work across application code, delivery pipelines and runtime operations. The common thread is simple: make systems understandable before making them clever.",
    experience: [
      ["2026", "Engineering Intern", "Lujo Hotel", "Automation tooling for mobile/ADB workflows, document processing, and internal productivity in an enterprise IT environment."],
      ["2025", "International Intern", "BilgeAdam Technology Services", "Backend and frontend delivery in an Agile/Scrum team using Git-based collaboration and testing practices."],
      ["2024—Now", "Freelance Software Developer", "International clients", "Scope definition, technical communication, and reliable remote software delivery."],
      ["2024", "Engineering Intern", "Yeniköy Kemerköy", "Industrial-scale enterprise systems, technical documentation, and cross-team engineering workflows."],
    ],
    capabilities: [
      ["Backend & data", "Python, TypeScript, Node.js, FastAPI, Django, PostgreSQL, Redis"],
      ["AI engineering", "LLM orchestration, RAG, structured output, agent evaluation, Playwright"],
      ["Infrastructure", "Docker, GitHub Actions, Nginx, Traefik, Prometheus, Grafana"],
      ["Systems", "Linux operations, self-hosting, observability, secure network tooling"],
    ],
    contactLabel: "CONTACT / NEXT",
    contactTitle: "Looking for an engineer who can move between research and production?",
    contactBody:
      "I am open to software engineering roles with international teams working on backend platforms, AI systems, developer tools, or infrastructure-heavy products.",
    email: "Send an email",
    linkedin: "LinkedIn",
    github: "GitHub",
    footer: "Designed around evidence. Built for the web.",
  },
  tr: {
    role: "YAZILIM MÜHENDİSİ · ARAŞTIRMA PROJESİ YÜRÜTÜCÜSÜ",
    nav: ["Projeler", "Araştırma", "Deneyim", "İletişim"],
    hero: {
      first: "Backend sistemleri,",
      accent: "yapay zekâ mühendisliği",
      last: "ve üretim otomasyonu.",
      intro:
        "Ölçülebilir yapay zekâ sistemlerinden açık kaynak geliştirici araçlarına ve self-hosted altyapıya kadar, araştırmanın üretimle buluştuğu güvenilir yazılımlar geliştiriyorum.",
      work: "Seçili projeleri gör",
      cv: "CV’yi indir",
    },
    proofTitle: "Sıfat değil, kanıt",
    proof: [
      ["01", "TÜBİTAK 2209-B", "Destekli araştırma projesi yürütücüsü"],
      ["02", "GenAI-Bench", "Otonom model değerlendirme platformu"],
      ["03", "confkit", "Açık kaynak Go konfigürasyon sözleşmeleri"],
      ["04", "Üretim sistemleri", "Docker, CI/CD ve gözlemlenebilirlik"],
    ],
    workLabel: "SEÇİLİ PROJELER / 2023—2026",
    workTitle: "Üretimin gerçek koşullarına dayanacak sistemler.",
    workIntro:
      "Ölçülebilir sonuçlar ve sürdürülebilir sistemler etrafında geliştirilen araştırma platformları, geliştirici araçları ve operasyon yazılımlarından seçki.",
    projects: [
      {
        index: "01",
        type: "ARAŞTIRMA · YZ DEĞERLENDİRME",
        title: "GenAI-Bench",
        description:
          "Web sitelerini haritalayan, birden fazla LLM’i paralel yöneten, üretilen testleri izole konteynerlerde çalıştıran ve sonuçları beş ağırlıklı metrik üzerinden puanlayan otonom platform.",
        meta: "Next.js · Express · Firecrawl · Redis · Docker · Playwright · GPT-4 · Gemini · DeepSeek",
        note: "TÜBİTAK 2209-B destekli · Proje yürütücüsü",
        href: "#research",
        link: "Araştırma özetini oku",
      },
      {
        index: "02",
        type: "AÇIK KAYNAK · GO",
        title: "confkit",
        description:
          "Go servisleri için tipli, doğrulanan ve secret-safe konfigürasyon sözleşmeleri. Hataları çalışma anından başlangıç aşamasına taşır; dokümantasyonu kodla senkron tutar.",
        meta: "Go · Generics · Doğrulama · Secret redaction · CI",
        note: "Açık kaynak kütüphane olarak yayımlandı",
        href: "https://github.com/ahmertsengol/confkit",
        link: "GitHub’da gör",
      },
      {
        index: "03",
        type: "ÜRETİM YAZILIMI · SAĞLIK",
        title: "Riva Klinik Otomasyonu",
        description:
          "Hasta kayıtları, randevu, aşı takibi ve faturalamayı kapsayan veteriner kliniği üretim sistemi; otomatik konteyner dağıtımı ve güncelleme akışıyla birlikte.",
        meta: "Django · PostgreSQL · Docker · GHCR · Watchtower",
        note: "Faaliyetteki gerçek bir işletme için geliştirildi",
        href: "https://github.com/ahmertsengol/riva-otomasyon",
        link: "GitHub’da gör",
      },
      {
        index: "04",
        type: "BİLGİSAYARLI GÖRÜ · EDGE AI",
        title: "TrackSense",
        description:
          "Yerel ONNX nesne tespitini gerçek zamanlı etiketleme ve bağlamsal sahne açıklamaları için bir görsel-dil modeliyle birleştiren hibrit görme asistanı.",
        meta: "Python · ONNX YOLO · Görsel-dil modelleri",
        note: "Yerel öncelikli çıkarım ve model destekli bağlam",
        href: "https://github.com/ahmertsengol/TrackSense",
        link: "GitHub’da gör",
      },
    ],
    researchLabel: "ARAŞTIRMA / GÜNCEL",
    researchTitle: "YZ sistemlerini karşılaştırılabilir, gözlemlenebilir ve yanıltılması daha zor hâle getirmek.",
    researchBody:
      "GenAI-Bench model değerlendirmesini bir sıralama tablosu ekran görüntüsü olarak değil, mühendislik sistemi olarak ele alıyor. Her model aynı görevi alıyor, izole bir ortamda çalışıyor ve başarı oranı, test hacmi, çalışma süresi, seçici kapsamı ve maliyet/token kullanımı üzerinden değerlendiriliyor.",
    researchQuote:
      "Amaç hangi modelin daha zeki göründüğünü sormak değil; aynı kısıtlar altında hangi sistemin güvenilir çalıştığını ölçmek.",
    researchPoints: [
      ["Paralel orkestrasyon", "Birden fazla LLM sağlayıcısı ortak ve hataya dayanıklı bir değerlendirme hattında çalışır."],
      ["İzole çalıştırma", "Model üretimi koda güvenmek yerine testler Docker konteynerlerinde çalıştırılır."],
      ["Operasyonel dayanıklılık", "Circuit breaker, hız sınırlama, yeniden deneme ve gözlemlenebilirlik mimariye dahildir."],
      ["Araştırma çıktısı", "IEEE formatındaki makale platformu, değerlendirme tasarımını ve sonuçları belgeler."],
    ],
    experienceLabel: "DENEYİM / UYGULAMA",
    experienceTitle: "Araştırma derinliği, üretim alışkanlıklarıyla birlikte.",
    experienceIntro:
      "Uygulama kodu, dağıtım hatları ve çalışma ortamı operasyonları arasında çalışıyorum. Ortak ilke basit: sistemi zekice yapmadan önce anlaşılır yap.",
    experience: [
      ["2026", "Mühendislik Stajyeri", "Lujo Hotel", "Kurumsal BT ortamında mobil/ADB iş akışları, doküman işleme ve dahili verimlilik için otomasyon araçları."],
      ["2025", "Uluslararası Stajyer", "BilgeAdam Technology Services", "Agile/Scrum ekibinde Git tabanlı iş birliği ve test pratikleriyle backend ve frontend geliştirme."],
      ["2024—Şimdi", "Serbest Yazılım Geliştirici", "Uluslararası müşteriler", "Kapsam belirleme, teknik iletişim ve güvenilir uzaktan yazılım teslimatı."],
      ["2024", "Mühendislik Stajyeri", "Yeniköy Kemerköy", "Endüstriyel ölçekli kurumsal sistemler, teknik dokümantasyon ve ekipler arası mühendislik süreçleri."],
    ],
    capabilities: [
      ["Backend ve veri", "Python, TypeScript, Node.js, FastAPI, Django, PostgreSQL, Redis"],
      ["YZ mühendisliği", "LLM orkestrasyonu, RAG, structured output, ajan değerlendirme, Playwright"],
      ["Altyapı", "Docker, GitHub Actions, Nginx, Traefik, Prometheus, Grafana"],
      ["Sistemler", "Linux operasyonları, self-hosting, gözlemlenebilirlik, güvenli ağ araçları"],
    ],
    contactLabel: "İLETİŞİM / SONRAKİ ADIM",
    contactTitle: "Araştırma ile üretim arasında çalışabilen bir mühendis mi arıyorsunuz?",
    contactBody:
      "Backend platformları, yapay zekâ sistemleri, geliştirici araçları veya altyapı yoğun ürünler geliştiren uluslararası ekiplerdeki yazılım mühendisliği rollerine açığım.",
    email: "E-posta gönder",
    linkedin: "LinkedIn",
    github: "GitHub",
    footer: "Kanıt üzerine tasarlandı. Web için geliştirildi.",
  },
} as const;

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];
  const cvHref = language === "en" ? "/Ahmet-Mert-Sengol-CV-EN.pdf" : "/Ahmet-Mert-Sengol-CV-TR.pdf";

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <main id="top" className="site-shell">
      <header className="masthead" aria-label="Primary navigation">
        <a className="identity" href="#top" aria-label="Ahmet Mert Şengöl — home">
          <span className="identity-meta">PORTFOLIO · 2026</span>
          <span className="identity-name">Ahmet Mert Şengöl</span>
        </a>
        <nav className="main-nav" aria-label="Portfolio sections">
          <a href="#work">{t.nav[0]}</a>
          <a href="#research">{t.nav[1]}</a>
          <a href="#experience">{t.nav[2]}</a>
          <a href="#contact">{t.nav[3]}</a>
        </nav>
        <div className="language-switch" role="group" aria-label="Language">
          <button type="button" onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button>
          <span aria-hidden="true">/</span>
          <button type="button" onClick={() => setLanguage("tr")} aria-pressed={language === "tr"}>TR</button>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-main reveal-one">
          <p className="eyebrow"><span aria-hidden="true" />{t.role}</p>
          <h1 id="hero-title">
            <span>{t.hero.first}</span>
            <em>{t.hero.accent}</em>
            <span>{t.hero.last}</span>
          </h1>
          <div className="hero-support">
            <p className="folio">PORTFOLIO<br />2026 — VOL. 01</p>
            <div className="hero-intro">
              <p>{t.hero.intro}</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#work">{t.hero.work}<span aria-hidden="true">↘</span></a>
                <a className="text-link" href={cvHref} download>{t.hero.cv}<span aria-hidden="true">↓</span></a>
              </div>
            </div>
          </div>
        </div>

        <aside className="proof-ledger reveal-two" aria-label={t.proofTitle}>
          <p className="ledger-title">{t.proofTitle}</p>
          {t.proof.map(([index, title, detail]) => (
            <div className="proof-row" key={index}>
              <span>{index}</span>
              <div><strong>{title}</strong><small>{detail}</small></div>
            </div>
          ))}
        </aside>
      </section>

      <div className="section-index" aria-hidden="true">
        <span>Selected Work <small>01</small></span>
        <span>Research <small>02</small></span>
        <span>Experience <small>03</small></span>
        <span>Contact <small>04</small></span>
      </div>

      <section id="work" className="work-section ink-section">
        <div className="section-heading">
          <p className="section-kicker">{t.workLabel}</p>
          <h2>{t.workTitle}</h2>
          <p>{t.workIntro}</p>
        </div>
        <div className="project-list">
          {t.projects.map((project) => {
            const external = project.href.startsWith("http");
            return (
              <article className="project" key={project.index}>
                <div className="project-index">{project.index}</div>
                <div className="project-core">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <p className="project-meta">{project.meta}</p>
                </div>
                <div className="project-outcome">
                  <p>{project.note}</p>
                  <a href={project.href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
                    {project.link}<span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="research" className="research-section">
        <div className="research-lead">
          <p className="section-kicker">{t.researchLabel}</p>
          <h2>{t.researchTitle}</h2>
          <p>{t.researchBody}</p>
        </div>
        <blockquote>{t.researchQuote}</blockquote>
        <div className="research-points">
          {t.researchPoints.map(([title, detail], index) => (
            <div className="research-point" key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="experience-section">
        <div className="experience-heading">
          <p className="section-kicker">{t.experienceLabel}</p>
          <h2>{t.experienceTitle}</h2>
          <p>{t.experienceIntro}</p>
        </div>
        <div className="experience-grid">
          <div className="timeline">
            {t.experience.map(([year, role, company, detail]) => (
              <article className="timeline-row" key={`${year}-${role}`}>
                <time>{year}</time>
                <div><h3>{role}</h3><p className="company">{company}</p></div>
                <p>{detail}</p>
              </article>
            ))}
          </div>
          <aside className="capabilities" aria-label="Capabilities">
            {t.capabilities.map(([title, detail]) => (
              <div key={title}><h3>{title}</h3><p>{detail}</p></div>
            ))}
          </aside>
        </div>
      </section>

      <section id="contact" className="contact-section ink-section">
        <p className="section-kicker">{t.contactLabel}</p>
        <h2>{t.contactTitle}</h2>
        <div className="contact-bottom">
          <p>{t.contactBody}</p>
          <div className="contact-links">
            <a className="button button-light" href="mailto:ahmertsengol@gmail.com">{t.email}<span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/ahmertsengol/" target="_blank" rel="noreferrer">{t.linkedin}<span aria-hidden="true">↗</span></a>
            <a href="https://github.com/ahmertsengol" target="_blank" rel="noreferrer">{t.github}<span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <footer>
        <span>© 2026 Ahmet Mert Şengöl</span>
        <span>{t.footer}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
