import { useEffect, useRef, useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { Heading, Text } from "@astryxdesign/core/Text";
import { VStack, HStack } from "@astryxdesign/core/Layout";
import { LogoMark, LogoWordmark } from "./components/Logo";
import { config, mapsUrl, wazeUrl, whatsappVisitUrl } from "./config";
import { useLatestSermons } from "./lib/sermons";

/* Hallmark · shape: Photographic · hero: Ledge · signature: worship photograph
   panel with hours and address at the base. Frame: Astryx side-gallery
   template adapted to the Ledge posture (copy resting at the base). */

/* Fotos reais em public/fotos/ (enviadas pelo celular): salve os arquivos
   com estes nomes e eles aparecem sozinhos; até lá vale a reserva. */
const HERO_PHOTO = "/fotos/hero-culto.jpg";
const HERO_FALLBACK =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/York_Minster_Nave_2%2C_Nth_Yorkshire%2C_UK_-_Diliff.jpg/1920px-York_Minster_Nave_2%2C_Nth_Yorkshire%2C_UK_-_Diliff.jpg";
const PASTOR_PHOTO = "/fotos/pastor.jpg";
const FIRST_CARD_PHOTO = "/fotos/culto-palavra.jpg";
const GENEROSIDADE_PHOTO = "/fotos/generosidade.jpg";
const WORSHIP_PHOTO = "/fotos/louvor.jpg";
function imgFallback(fallback: string) {
  return (e: React.SyntheticEvent<HTMLImageElement>) => {
    if (!e.currentTarget.src.endsWith(fallback.slice(-30))) e.currentTarget.src = fallback;
  };
}
const SECOND_PHOTO = "/fotos/palco.jpg";
const SECOND_FALLBACK =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/D%C3%BClmen%2C_Heilig-Kreuz-Kirche%2C_Innenansicht_--_2019_--_3022-6.jpg/1280px-D%C3%BClmen%2C_Heilig-Kreuz-Kirche%2C_Innenansicht_--_2019_--_3022-6.jpg";
const COMMUNITY_PHOTO = "/fotos/congregacao.jpg";
const COMMUNITY_FALLBACK =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/%D7%99%D7%93%D7%99%D7%99%D7%9D_%D7%A9%D7%9C_%D7%99%D7%9C%D7%93%D7%99%D7%9D_%D7%A2%D7%9C_%D7%99%D7%93_%D7%A9%D7%9C_%D7%A1%D7%91%D7%AA%D7%90.jpg/1280px-%D7%99%D7%93%D7%99%D7%99%D7%9D_%D7%A9%D7%9C_%D7%99%D7%9C%D7%93%D7%99%D7%9D_%D7%A2%D7%9C_%D7%99%D7%93_%D7%A9%D7%9C_%D7%A1%D7%91%D7%AA%D7%90.jpg";

const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Cultos", href: "#cultos" },
  { label: "Mensagens", href: "#mensagens" },
  { label: "Contribuição", href: "#contribuicao" },
  { label: "Localização", href: "#localizacao" },
];

function ArrowDownIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 5v14M19 12l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M8 5v14l11-7z" fill="currentColor" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 12h16m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" strokeLinejoin="round" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13z" strokeLinejoin="round" />
      <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" strokeLinejoin="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="currentColor" />
      <path d="M10 9.3v5.4l4.8-2.7L10 9.3z" style={{ fill: "var(--color-background-body)" }} />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">
      <path d="M13.5 21v-6.9h2.3l.4-2.7h-2.7V9.6c0-.8.3-1.3 1.4-1.3h1.4V5.9c-.3 0-1.1-.1-2-.1-2 0-3.3 1.2-3.3 3.4v2.2H8.6v2.7H11V21h2.5z" />
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 2.5c.8 3.2-1.4 4.9-2.9 6.6C7.7 10.6 7 12.3 7 14.4a5 5 0 0 0 10 0c0-1.5-.5-2.7-1.3-3.9-.4 1-1.1 1.7-2.1 2 .4-2.8-.3-6.9-1.6-10Z" strokeLinejoin="round" />
    </svg>
  );
}

const SCHEDULE = [
  {
    day: "Domingo à noite",
    time: "18h00",
    title: "Culto de Celebração",
    desc: "Nosso culto principal, presencial e online, para você participar de onde estiver.",
    Icon: HeartIcon,
    badge: "Transmissão ao vivo",
  },
  {
    day: "Quarta-feira à noite",
    time: "19h30",
    title: "Quarta de Fé",
    desc: "Curas e Libertações.",
    Icon: BookIcon,
    badge: null,
  },
  {
    day: "Sábado à noite",
    time: "19h30",
    title: "MOVE Jovens",
    desc: "O encontro dos jovens da igreja, todo sábado à noite.",
    Icon: FlameIcon,
    badge: null,
  },
];

const PURPOSES = [
  { word: "Amor", line: "Um lugar para ser amado." },
  { word: "Missões", line: "Ganhar todas as pessoas para Jesus, com a cidade no coração." },
  { word: "Adoração", line: "Em Espírito e em verdade, na presença de Deus." },
  { word: "Comunhão", line: "Nas Casas de Fé, ninguém caminha sozinho." },
  { word: "Serviço", line: "Dons a serviço de pessoas, na igreja e na cidade." },
  { word: "Discipulado", line: "Pessoas comuns se tornando extraordinários discípulos de Jesus." },
];

const WEEKLY_SERVICES = [
  { label: "Culto de domingo", day: 0, hour: 18, minute: 0 },
  { label: "Quarta de Fé", day: 3, hour: 19, minute: 30 },
  { label: "MOVE Jovens", day: 6, hour: 19, minute: 30 },
] as const;

function nextService(now: Date): { label: string; at: Date } | null {
  let best: { label: string; at: Date } | null = null;
  for (const s of WEEKLY_SERVICES) {
    const at = new Date(now);
    at.setHours(s.hour, s.minute, 0, 0);
    at.setDate(at.getDate() + ((s.day - now.getDay() + 7) % 7));
    if (at <= now) at.setDate(at.getDate() + 7);
    if (!best || at < best.at) best = { label: s.label, at };
  }
  return best;
}

const MISSION = "Fazer com que pessoas comuns se tornem extraordinários discípulos de Jesus.";
const VISION =
  "Ser uma Igreja inovadora, útil à sociedade, que adora ao Senhor em Espírito e em verdade, ensina para transformação e gera ministros eficazes que priorizam a evangelização e a comunhão nas Casas de Fé.";

/* Manifesto (referência Orvante): as palavras da missão se acendem
   de cinza para branco conforme a seção atravessa a tela. */
function Manifesto() {
  const ref = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.85 - r.top) / (r.height * 0.9);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const words = MISSION.split(" ");
  return (
    <section className="manifesto" ref={ref} aria-label="Nossa missão">
      <div className="manifesto-bar">
        <div className="wrap manifesto-bar-inner">
          <span>Mogi Mirim/SP</span>
          <a className="manifesto-scroll" href="#sobre">
            Role para conhecer <ArrowDownIcon />
          </a>
          <span>Domingo às 18h</span>
        </div>
      </div>
      <div className="wrap manifesto-body">
        <p className="manifesto-words" aria-label={MISSION}>
          {words.map((word, i) => {
            const fill = Math.min(1, Math.max(0, progress * words.length - i + 1.5));
            return (
              <span key={i} aria-hidden="true" style={{ opacity: 0.45 + 0.55 * fill }}>
                {word}{" "}
              </span>
            );
          })}
        </p>
        <p className="manifesto-sub">
          {VISION} <span className="dim">Ganhar todas as pessoas para Jesus.</span>
        </p>
      </div>
    </section>
  );
}

/* Letreiro em movimento (ideia dos cards de vídeo do Reelmark):
   a frase da igreja correndo sem parar sob o hero. */
function MarqueeStrip() {
  const words = ["Experimente ser amado", "Amar a Deus", "Amar pessoas", "Transformar a cidade"];
  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <span className="marquee-copy" key={copy}>
            {words.map((w) => (
              <span key={w}>
                {w} <i>✦</i>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

/* Chave PIX com botão de copiar (foto amarela da generosidade). */
function PixBox() {
  const [copied, setCopied] = useState(false);
  const copyPix = async () => {
    try {
      await navigator.clipboard.writeText(config.pix);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="pix-box">
      <span className="pix-label">Chave PIX · dízimos e ofertas</span>
      <span className="pix-key num">{config.pix}</span>
      <button type="button" className="pix-copy" onClick={copyPix} aria-live="polite">
        {copied ? "Copiado ✓" : "Copiar chave"}
      </button>
    </div>
  );
}

export default function App() {
  const sermons = useLatestSermons();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [nowTick, setNowTick] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNowTick(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  const year = new Date().getFullYear();
  const liveSermon = sermons.find((s) => s.live) ?? null;
  const heroLiveHref = liveSermon ? liveSermon.url : config.youtubeChannelUrl;
  const upcoming = nextService(nowTick);
  const diffMins = upcoming ? Math.max(0, Math.floor((upcoming.at.getTime() - nowTick.getTime()) / 60000)) : 0;
  const countdownText = diffMins >= 1440
    ? `${Math.floor(diffMins / 1440)}d ${Math.floor((diffMins % 1440) / 60)}h`
    : diffMins >= 60
      ? `${Math.floor(diffMins / 60)}h${String(diffMins % 60).padStart(2, "0")}`
      : `${diffMins}min`;

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="wrap header-inner">
          <a href="#inicio" aria-label="Igreja Amor e Fé, voltar ao início">
            <LogoWordmark />
          </a>
          <nav className="site-nav" aria-label="Navegação principal">
            {NAV_LINKS.map((link) => (
              <a key={link.href} className="nav-link" href={link.href}>{link.label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <Button label="Planeje sua visita" variant="primary" size="sm" href="#localizacao" />
            <button
              className="menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobileMenu"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu" id="mobileMenu">
          <nav aria-label="Navegação móvel">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
            ))}
          </nav>
          <Button label="Planeje sua visita" variant="primary" href="#localizacao" width="100%" />
        </div>
      )}

      <main id="conteudo">
        {/* Hero cinematográfico: foto em tela cheia com zoom lento, título que sobe por linhas */}
        <section className="hero" id="inicio">
          <div className="comunhao-faixa">
            <img src="/fotos/comunhao.webp" alt="2027, o ano da Comunhão" width={1000} height={189} fetchPriority="high" />
          </div>
          <div className="hero-photo-wrap" aria-hidden="true">
            <img className="hero-img" src={HERO_PHOTO} onError={imgFallback(HERO_FALLBACK)} alt="" width={1920} height={1355} fetchPriority="high" />
          </div>
          <div className="wrap hero-inner">
            <div className="hero-date" aria-hidden="true">
              <span>Mogi Mirim/SP</span>
              <span>Domingo às 18h</span>
            </div>
            <VStack gap={6} vAlign="end" className="hero-copy">
              <VStack gap={3}>
                <Heading level={1} className="hero-title">
                  <span className="hero-line">Um lugar para viver</span>
                  <span className="hero-line">o amor de Deus</span>
                  <span className="hero-line">e fortalecer a sua fé</span>
                </Heading>
                <Text type="body" className="hero-sub">
                  Uma igreja acolhedora para você e sua família: fé, comunhão e uma nova história
                  sendo escrita por Deus.
                </Text>
              </VStack>
              <HStack gap={3} vAlign="center" className="hero-ctas">
                <Button label="Quero Visitar" variant="primary" size="lg" href="#localizacao" />
                <Button
                  label={liveSermon ? "Assistir ao vivo" : "Assistir Online"}
                  variant="secondary"
                  size="lg"
                  href={heroLiveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon={<PlayIcon />}
                />
              </HStack>
              <p className="hero-when">
                <strong>Cultos</strong> domingo às 18h, quarta às 19h30, sábado MOVE Jovens às 19h30. {config.endereco}{" "}
                  <strong>Próximo:</strong> {upcoming?.label} em {countdownText}.
              </p>
            </VStack>
            <div className="hero-stats">
              <div className="hero-stat-dark">
                <strong>18h</strong>
                <span>Culto de domingo</span>
                <small>Quarta 19h30 · MOVE Jovens sábado 19h30</small>
              </div>
              <figure className="hero-stat-photo">
                <img src={FIRST_CARD_PHOTO} onError={imgFallback(SECOND_FALLBACK)} alt="Pastor Ricardo e equipe de louvor adorando durante o culto" width={720} height={405} loading="lazy" />
                <figcaption>Culto de domingo · 18h</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <MarqueeStrip />
        <Manifesto />

        {/* Sobre: lede serifada uma vez + linhas de essência */}
        <section className="block-sand" id="sobre">
          <div className="wrap">
            <p className="serif-lede reveal">Um lugar para ser amado.</p>
            <div className="section-head reveal">
              <Heading level={2}>Sobre a igreja</Heading>
            </div>
            <div className="sobre-grid">
            <div className="info-rows reveal">
              <article className="info-row">
                <h3>Propósito</h3>
                <p>
                  Ser uma igreja bíblica dirigida pelos propósitos de Jesus:{" "}
                  <strong>Amor, Missões, Adoração, Comunhão, Serviço e Discipulado</strong>.
                </p>
              </article>
              <article className="info-row">
                <h3>Valores</h3>
                <p>
                  Ser uma Igreja que vive em <strong>amor e fé</strong> na Palavra de Deus, com a
                  família nos padrões bíblicos como principal investimento, trabalhando de modo
                  contextualizado e excelente.
                </p>
              </article>
            </div>
            <figure className="sobre-media reveal">
              <img
                src={COMMUNITY_PHOTO}
                onError={imgFallback(COMMUNITY_FALLBACK)}
                alt="Congregação reunida adorando durante o culto"
                width={1280}
                height={1200}
                loading="lazy"
              />
              <figcaption>Uma família para pertencer.</figcaption>
            </figure>
            </div>
          </div>
        </section>

        {/* Cultos */}
        <section className="block" id="cultos">
          <div className="wrap">
            <div className="section-head reveal">
              <Heading level={2}>Horários dos cultos</Heading>
              <p className="section-lead">
                Temos um lugar preparado para você em cada culto. Venha como você está, aqui você é
                importante para nós.
              </p>
            </div>
            <div className="schedule-list">
              {SCHEDULE.map((item) => (
                <article className="schedule-row reveal" key={`${item.day}-${item.time}`}>
                  <span className="schedule-icon" aria-hidden="true">
                    <item.Icon />
                  </span>
                  <div className="schedule-main">
                    <span className="schedule-day">{item.day}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    {item.badge && <span className="schedule-badge">{item.badge}</span>}
                  </div>
                  <p className="schedule-time num">{item.time}</p>
                </article>
              ))}
            </div>
            <figure className="cultos-media reveal">
              <img
                src={WORSHIP_PHOTO}
                onError={imgFallback(SECOND_FALLBACK)}
                alt="Pastor Ricardo e equipe de louvor adorando durante o culto"
                width={1400}
                height={788}
                loading="lazy"
              />
              <figcaption>Adoração em Espírito e em verdade.</figcaption>
            </figure>
            <p className="schedule-note reveal">
              Espaço para as crianças nos cultos de domingo. Chegue alguns minutos antes.
            </p>
          </div>
        </section>

        {/* Essência: a palavra da igreja, num bloco quieto */}
        <section className="block-soft" id="essencia">
          <div className="wrap about-copy">
            <p className="reveal">
              A Igreja Amor e Fé é uma igreja visionária, desejosa de viver mais de Deus e da Sua
              vontade em tudo o que faz. Cremos no esforço do homem, mas{" "}
              <strong>confiamos no poder de Deus</strong>.
            </p>
            <p className="reveal">
              Temos visto esse poder agindo sobre casamentos restaurados, dando direção aos jovens,
              libertando das enfermidades e concedendo salvação, através das Casas de Fé e dos
              ministérios à sua disposição. Que aqui você viva o melhor tempo da sua vida na
              presença gloriosa do Espírito Santo.
            </p>
            <figure className="pastors-media reveal">
              <img
                src={PASTOR_PHOTO}
                onError={imgFallback(COMMUNITY_FALLBACK)}
                alt="Pastor Ricardo Oliveira e Pastora Odete Oliveira com microfones"
                width={1280}
                height={854}
                loading="lazy"
              />
              <figcaption>Pastor Ricardo Oliveira e Pastora Odete Oliveira</figcaption>
            </figure>
            <p className="pastors-sign reveal">Pastor Ricardo Oliveira e Pastora Odete Oliveira cuidam desta família com amor.</p>
          </div>
        </section>

        {/* Mensagens: trilho das últimas pregações (atualização automática) */}
        <section className="block-sand" id="mensagens">
          <div className="wrap">
            <div className="section-head section-head-row reveal">
              <div>
                <Heading level={2}>Últimas mensagens</Heading>
                <p className="section-lead">
                  Ensino para transformação: assista, compartilhe e seja fortalecido na fé, onde
                  você estiver.
                </p>
              </div>
              <Button
                label="Canal no YouTube"
                variant="secondary"
                href={config.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            </div>
            <div className="rail reveal">
              {sermons.map((sermon) => (
                <article className={`message-card${sermon.live ? " is-live" : ""}`} key={sermon.id}>
                  <div className="message-thumb">
                    <img
                      src={sermon.thumb}
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.dataset.fb) return;
                        img.dataset.fb = "1";
                        img.src = `https://i.ytimg.com/vi/${sermon.id}/mqdefault.jpg`;
                      }}
                      alt={`${sermon.title}${sermon.speaker ? `, ${sermon.speaker}` : ""}`}
                      loading="lazy"
                      decoding="async"
                      width={320}
                      height={180}
                    />
                    <a
                      className="play-btn"
                      href={sermon.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Assistir à mensagem ${sermon.title} no YouTube`}
                    >
                      <PlayIcon />
                    </a>
                  </div>
                  <div className="message-body">
                    <p className="message-byline">{sermon.byline}</p>
                    <h3>{sermon.title}</h3>
                    <p>{sermon.description}</p>
                    <a className="text-link" href={sermon.url} target="_blank" rel="noopener noreferrer">
                      Assistir <ArrowIcon />
                    </a>
                  </div>
                </article>
              ))}
              <article className="message-card canal-card">
                <LogoMark />
                <p>Mensagens novas toda semana, direto do culto para a sua casa.</p>
                <a className="text-link" href={config.youtubeChannelUrl} target="_blank" rel="noopener noreferrer">
                  Ver todas no canal <ArrowIcon />
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* Propósito em palavras grandes */}
        <section className="block" id="proposito">
          <div className="wrap">
            <div className="section-head reveal">
              <Heading level={2}>Nossos propósitos</Heading>
              <p className="section-lead">
                Amor e fé na Palavra, família como principal investimento.
              </p>
            </div>
            <ol className="purpose-list reveal">
              {PURPOSES.map((purpose) => (
                <li key={purpose.word}>
                  <span className="purpose-word">{purpose.word}</span>
                  <p>{purpose.line}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contribuição: a foto amarela da generosidade, com a chave PIX */}
        <section className="block" id="contribuicao">
          <div className="wrap contribuicao-grid">
            <figure className="contribuicao-media reveal">
              <img
                src={GENEROSIDADE_PHOTO}
                onError={imgFallback(SECOND_FALLBACK)}
                alt="Banner amarelo de generosidade da Igreja Amor e Fé, com o QR Code para contribuir"
                width={900}
                height={1125}
                loading="lazy"
              />
            </figure>
            <div className="reveal">
              <div className="section-head contribuicao-head">
                <Heading level={2}>Seja generoso</Heading>
                <p className="section-lead">
                  Dízimos e ofertas sustentam a obra, as Casas de Fé e o cuidado com pessoas.
                  Contribua pelo PIX, escaneando o QR Code do banner ou copiando a chave abaixo.
                </p>
              </div>
              <PixBox />
              <p className="contribuicao-note">
                “Deus ama ao que dá com alegria.” — 2 Coríntios 9:7. Dúvidas?{" "}
                <a className="text-link contribuicao-wa" href={`https://wa.me/${config.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  Fale no WhatsApp <ArrowIcon />
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* Localização */}
        <section className="block-sand" id="localizacao">
          <div className="wrap location-grid">
            <div className="location-text reveal">
              <Heading level={2}>Estamos esperando por você</Heading>
              <p className="section-lead">
                Escolha a melhor rota e venha neste domingo.
              </p>
              <address className="location-address">
                <strong>Igreja Amor e Fé</strong>
                <span>{config.endereco}</span>
                <span>WhatsApp {config.whatsappDisplay}</span>
                <span>Instagram {config.instagramHandle}</span>
              </address>
              <div className="location-actions">
                <Button label="Abrir no Google Maps" variant="primary" href={mapsUrl} target="_blank" rel="noopener noreferrer" />
                <Button label="Abrir no Waze" variant="secondary" href={wazeUrl} target="_blank" rel="noopener noreferrer" />
              </div>
              <div className="btn-visit">
                <Button label="Planeje sua visita" variant="ghost" href={whatsappVisitUrl} target="_blank" rel="noopener noreferrer" />
              </div>
              <div className="social-row">
                <a href="https://www.instagram.com/souigrejaamorefe" target="_blank" rel="noopener noreferrer" aria-label="Instagram da Igreja Amor e Fé, @souigrejaamorefe">
                  <InstagramIcon />
                </a>
                <a href={config.youtubeChannelUrl} target="_blank" rel="noopener noreferrer" aria-label="YouTube da Igreja Amor e Fé">
                  <YoutubeIcon />
                </a>
                <a href="https://www.facebook.com/p/Igreja-Amor-e-F%C3%A9-61557759844540/" target="_blank" rel="noopener noreferrer" aria-label="Facebook da Igreja Amor e Fé">
                  <FacebookIcon />
                </a>
              </div>
            </div>
            <figure className="location-media reveal">
              <img
                className="location-photo photo-warm"
                src={SECOND_PHOTO}
                onError={imgFallback(SECOND_FALLBACK)}
                alt="Congregação reunida durante o culto na Igreja Amor e Fé"
                width={1280}
                height={854}
                loading="lazy"
              />
              <figcaption className="location-caption">
                <PinIcon />
                <span>{config.endereco}</span>
              </figcaption>
            </figure>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              <LogoWordmark />
              <p>Pessoas comuns se tornando extraordinários discípulos de Jesus.</p>
              <div className="social-row social-row-dark">
                <a href="https://www.instagram.com/souigrejaamorefe" target="_blank" rel="noopener noreferrer" aria-label="Instagram da Igreja Amor e Fé, @souigrejaamorefe">
                  <InstagramIcon />
                </a>
                <a href={config.youtubeChannelUrl} target="_blank" rel="noopener noreferrer" aria-label="YouTube da Igreja Amor e Fé">
                  <YoutubeIcon />
                </a>
                <a href="https://www.facebook.com/p/Igreja-Amor-e-F%C3%A9-61557759844540/" target="_blank" rel="noopener noreferrer" aria-label="Facebook da Igreja Amor e Fé">
                  <FacebookIcon />
                </a>
              </div>
            </div>
            <nav className="footer-col" aria-label="Links rápidos">
              <h3>Links rápidos</h3>
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href}>{link.label}</a>
              ))}
              <a href="#proposito">Propósitos</a>
            </nav>
            <div className="footer-col">
              <h3>Cultos</h3>
              <p>Domingo 18h<br />Quarta-feira 19h30<br />Sábado MOVE Jovens 19h30</p>
              <h3 className="footer-col-gap">Visite</h3>
              <p>{config.endereco}<br />WhatsApp {config.whatsappDisplay}</p>
            </div>
          </div>
          <p className="footer-credits">
            Fotografias da Igreja Amor e Fé. Reservas temporárias:{" "}
            <a href="https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Heilig-Kreuz-Kirche,_Innenansicht_--_2019_--_3022-6.jpg" target="_blank" rel="noopener noreferrer">
              Dietmar Rabich
            </a>{" "}
            (CC BY-SA 4.0) e{" "}
            <a href="https://commons.wikimedia.org/wiki/File:York_Minster_Nave_2,_Nth_Yorkshire,_UK_-_Diliff.jpg" target="_blank" rel="noopener noreferrer">
              Diliff
            </a>{" "}
            (CC BY-SA 3.0) e{" "}
            <a href="https://commons.wikimedia.org/wiki/File:%D7%99%D7%93%D7%99%D7%99%D7%9D_%D7%A9%D7%9C_%D7%99%D7%9C%D7%93%D7%99%D7%9D_%D7%A2%D7%9C_%D7%99%D7%93_%D7%A9%D7%9C_%D7%A1%D7%91%D7%AA%D7%90.jpg" target="_blank" rel="noopener noreferrer">
              Hlmb
            </a>{" "}
            (CC BY-SA 4.0), Wikimedia Commons.
          </p>
          <div className="footer-bottom">
            <p>© {year} Igreja Amor e Fé. Todos os direitos reservados.</p>
            <p>Pastor Ricardo Oliveira e Pastora Odete Oliveira</p>
          </div>
        </div>
      </footer>
    </>
  );
}
