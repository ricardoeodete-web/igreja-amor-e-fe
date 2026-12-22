import { useEffect, useState } from "react";
import { config } from "../config";

/* Atualização automática das últimas pregações (YouTube).
   Lê o feed RSS público do canal via proxies (o feed não tem CORS),
   filtra só mensagens (ignora fundo musical, audiobook, shorts etc.)
   e prioriza transmissões ao vivo. Sem rede, usa o fallback abaixo. */

export interface Sermon {
  id: string;
  title: string; // título limpo (sem o nome do pregador)
  speaker: string; // pregador, quando vem no título
  byline: string; // "Pr. Ricardo Oliveira, há 2 dias"
  description: string;
  url: string;
  thumb: string;
  live: boolean;
}

/* Fallback estático: últimas pregações conhecidas (dez/2026) */
const FALLBACK_RAW = [
  { id: "5soorETmALQ", title: "DOMINGO DE PRIMÍCIAS - Pr. Ricardo Oliveira", published: "2026-12-14T10:58:36+00:00" },
  { id: "riUZxWbtC64", title: "Domingo na Amor e Fé - Pr. Ricardo Oliveira", published: "2026-12-13T20:08:37+00:00" },
  { id: "M4exmdR2-jk", title: "Quarta de Fé - - Bp. Antonio", published: "2026-12-10T12:24:38+00:00" },
];

function plural(n: number, singular: string, pluralForm: string) {
  return n === 1 ? singular : pluralForm;
}

export function relativePt(iso: string): string {
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return "";
  const diff = Date.now() - t;
  if (diff < 60 * 60 * 1000) return "agora há pouco";
  const hours = Math.floor(diff / 3600000);
  if (hours < 24) return `há ${hours} ${plural(hours, "hora", "horas")}`;
  const days = Math.floor(diff / 86400000);
  if (days < 7) return `há ${days} ${plural(days, "dia", "dias")}`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return `há ${weeks} ${plural(weeks, "semana", "semanas")}`;
  const months = Math.floor(days / 30);
  if (months < 12) return `há ${months} ${plural(months, "mês", "meses")}`;
  const years = Math.floor(days / 365);
  return `há ${years} ${plural(years, "ano", "anos")}`;
}

function tidyTitle(raw: string): { main: string; speaker: string } {
  const parts = raw.split(/\s*-\s*/).map((s) => s.trim()).filter(Boolean);
  let main = parts[0] ?? raw;
  const speaker = parts.slice(1).join(" - ");
  if (main === main.toUpperCase() && /[A-ZÀ-Ú]/.test(main)) {
    const minor = ["de", "da", "do", "das", "dos", "e", "em", "na", "no", "para", "com"];
    main = main
      .toLocaleLowerCase("pt-BR")
      .split(" ")
      .map((w, i) => (i > 0 && minor.includes(w) ? w : w.charAt(0).toLocaleUpperCase("pt-BR") + w.slice(1)))
      .join(" ");
  }
  return { main: main.replace(/[.]+$/, "").trim(), speaker };
}

function toSermon(raw: { id: string; title: string; published: string }): Sermon {
  const { main, speaker } = tidyTitle(raw.title);
  const live = /ao vivo|\blive\b/i.test(raw.title);
  const when = relativePt(raw.published);
  return {
    id: raw.id,
    title: main,
    speaker,
    byline: live ? "Ao vivo agora" : speaker ? `${speaker}, ${when}` : `Mensagem, ${when}`,
    description: live
      ? "Entre agora e assista ao culto ao vivo."
      : speaker
        ? `Mensagem completa com ${speaker}. Assista no canal oficial.`
        : "Assista à mensagem completa no canal oficial.",
    url: `https://www.youtube.com/watch?v=${raw.id}`,
    // miniatura leve (320x180 WebP, ~5 KB) em vez da hqdefault (~40 KB)
    thumb: `https://i.ytimg.com/vi_webp/${raw.id}/mqdefault.webp`,
    live,
  };
}

const EXCLUDE = /(fundo musical|audiobook|playback|coral|é natal|e natal|crianças|criancas|anos de amor|anos de fé|meditaç|meditac|devocional|piano|^\d{1,2} de \w+ de \d{4}$)/i;

function selectSermons(raw: { id: string; title: string; published: string }[]): Sermon[] {
  return raw
    .filter((v) => v.id && v.title && !EXCLUDE.test(v.title.toLocaleLowerCase("pt-BR")))
    .sort((a, b) => {
      const liveDiff = (/ao vivo|\blive\b/i.test(b.title) ? 1 : 0) - (/ao vivo|\blive\b/i.test(a.title) ? 1 : 0);
      return liveDiff !== 0 ? liveDiff : new Date(b.published).getTime() - new Date(a.published).getTime();
    })
    .slice(0, 3)
    .map(toSermon);
}

async function fetchTimeout(url: string, ms: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { signal: controller.signal, cache: "no-store" });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchViaRss2Json(): Promise<{ id: string; title: string; published: string }[]> {
  const rss = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(config.youtubeChannelId)}`;
  const res = await fetchTimeout(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rss)}`, 8000);
  if (!res.ok) throw new Error(`rss2json ${res.status}`);
  const json = (await res.json()) as { items?: { title: string; link: string; pubDate: string }[] };
  if (!json.items) throw new Error("rss2json sem itens");
  return json.items.map((item) => {
    let id = "";
    try {
      id = new URL(item.link).searchParams.get("v") ?? "";
    } catch {
      id = "";
    }
    return { id, title: item.title, published: item.pubDate };
  });
}

async function fetchViaAllOrigins(): Promise<{ id: string; title: string; published: string }[]> {
  const rss = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(config.youtubeChannelId)}`;
  const res = await fetchTimeout(`https://api.allorigins.win/raw?url=${encodeURIComponent(rss)}`, 8000);
  if (!res.ok) throw new Error(`allorigins ${res.status}`);
  const xml = await res.text();
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  if (doc.querySelector("parsererror")) throw new Error("XML inválido");
  return [...doc.getElementsByTagName("entry")].map((entry) => ({
    id: entry.getElementsByTagName("yt:videoId")[0]?.textContent.trim() ?? "",
    title: entry.getElementsByTagName("title")[0]?.textContent.trim() ?? "",
    published: entry.getElementsByTagName("published")[0]?.textContent.trim() ?? "",
  }));
}

const FALLBACK: Sermon[] = FALLBACK_RAW.map(toSermon);

export function useLatestSermons(): Sermon[] {
  const [sermons, setSermons] = useState<Sermon[]>(FALLBACK);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const raw = await fetchViaRss2Json().catch(() => fetchViaAllOrigins());
        const picked = selectSermons(raw);
        if (!cancelled && picked.length) setSermons(picked);
      } catch {
        /* offline ou feed indisponível: mantém o fallback */
      }
    }
    void load();
    const id = setInterval(load, 15 * 60 * 1000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return sermons;
}
