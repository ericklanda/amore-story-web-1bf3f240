import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import useEmblaCarousel from "embla-carousel-react";
import { toast } from "sonner";
import { submitRsvp } from "@/lib/rsvp.functions";
import { lookupInvitationSendByToken } from "@/lib/invitation-sends.functions";
import g6 from "@/assets/gaby-saul/gs-6.jpg.asset.json";
import g35 from "@/assets/gaby-saul/gs-35.jpg.asset.json";
import g51 from "@/assets/gaby-saul/gs-51.jpg.asset.json";
import g62 from "@/assets/gaby-saul/gs-62.jpg.asset.json";
import g73 from "@/assets/gaby-saul/gs-73.jpg.asset.json";
import g81 from "@/assets/gaby-saul/gs-81.jpg.asset.json";
import g108 from "@/assets/gaby-saul/gs-108.jpg.asset.json";
import g108Principal from "@/assets/gaby-saul/gs-108-principal.jpg.asset.json";
import g169 from "@/assets/gaby-saul/gs-169.jpg.asset.json";
import g195 from "@/assets/gaby-saul/gs-195.jpg.asset.json";
import g202 from "@/assets/gaby-saul/gs-202.jpg.asset.json";
import g239 from "@/assets/gaby-saul/gs-239.jpg.asset.json";
import g244 from "@/assets/gaby-saul/gs-244.jpg.asset.json";
import g270 from "@/assets/gaby-saul/gs-270.jpg.asset.json";
import g289 from "@/assets/gaby-saul/gs-289.jpg.asset.json";
import g292 from "@/assets/gaby-saul/gs-292.jpg.asset.json";
import g329 from "@/assets/gaby-saul/gs-329.jpg.asset.json";
import g335 from "@/assets/gaby-saul/gs-335.jpg.asset.json";
import g346 from "@/assets/gaby-saul/gs-346.jpg.asset.json";
import g364 from "@/assets/gaby-saul/gs-364.jpg.asset.json";
import g382 from "@/assets/gaby-saul/gs-382.jpg.asset.json";

const SITE_URL = "https://invitaciones.blcksocial.com";
const PREVIEW_IMG = `${SITE_URL}${g202.url}`;
const TITLE = "Gaby & Saúl · Nuestra Boda";
const DESCRIPTION = "Invitación de boda de Gaby y Saúl · 24 de abril de 2027, Ciudad Juárez.";

export const Route = createFileRoute("/gaby-saul")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: "Acompáñanos a celebrar nuestro gran día." },
      { property: "og:image", content: PREVIEW_IMG },
      { property: "og:url", content: `${SITE_URL}/gaby-saul` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: "Acompáñanos a celebrar nuestro gran día." },
      { name: "twitter:image", content: PREVIEW_IMG },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/gaby-saul` }],
  }),
  component: GabySaulInvitation,
});

/* 24 de abril de 2027, 6:00 pm en Ciudad Juárez (UTC-6 en esa fecha) */
const WEDDING_DATE = new Date("2027-04-24T18:00:00-06:00");
const HASHTAG = "#GabyYSaul2027";
const WHATSAPP_NUMBER = "5216565570981";
const WHATSAPP_DISPLAY = "656 557 0981";
const YOUTUBE_SONG_ID = "GxldQ9eX2wo";
const RSVP_DEADLINE = "24 de marzo de 2027";
const CLABE = "014116606358562176";
const PAYPAL_URL = "https://www.paypal.com/paypalme/GabySaul2027";

/* Paleta de la pareja */
const C = {
  olive: "#4D5935",
  oliveDeep: "#3A4428",
  sage: "#A2A97C",
  sageSoft: "#E6E8D3",
  coral: "#E87968",
  orange: "#F38A33",
  burgundy: "#82233E",
  cream: "#F8F4EA",
  card: "#FFFDF7",
  text: "#3B4229",
  muted: "#6F7558",
  border: "#D5D8BC",
};

const CEREMONY = {
  label: "Ceremonia religiosa",
  icon: "⛪",
  time: "6:00 pm",
  place: "Parroquia Todos los Santos",
  address: "Alameda Nte. 235, Col. Alameda, 32400 Juárez, Chih.",
  maps: "https://maps.app.goo.gl/GNVma87VLYdUPTdn7",
};
const RECEPTION = {
  label: "Recepción",
  icon: "🥂",
  time: "8:00 pm",
  place: "Quinta Mariel Fernanda",
  address: "Calle Durango #102, Col. El Pensamiento, 32575 Juárez, Chih.",
  maps: "https://maps.app.goo.gl/QKW1zVju6rib5vC48",
};

const mapsSearch = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const HOTELS = [
  {
    tag: "Hotel sede",
    name: "Four Points by Sheraton Ciudad Juárez",
    address: "Avenida Del Charro, Partido Díaz 215-2, 32349 Juárez, Chih.",
    phone: "+52 656 692 1900",
  },
  {
    tag: "Otra buena opción",
    name: "Holiday Inn Ciudad Juárez by IHG",
    address: "Av. Tecnológico 3620, Partido Iglesias, 32617 Juárez, Chih.",
    phone: "+52 656 629 4000",
  },
  {
    tag: "Otra buena opción",
    name: "Krystal Urban Ciudad Juárez",
    address: "Av. Tecnológico 3750, Partido Iglesias, 32528 Juárez, Chih.",
    phone: "+52 656 649 0300",
  },
];

type Photo = { src: string; portrait?: boolean };
const GALLERY: Photo[] = [
  { src: g6.url },
  { src: g169.url, portrait: true },
  { src: g62.url },
  { src: g202.url },
  { src: g335.url, portrait: true },
  { src: g73.url },
  { src: g244.url },
  { src: g346.url, portrait: true },
  { src: g81.url },
  { src: g270.url },
  { src: g108.url },
  { src: g382.url, portrait: true },
  { src: g195.url },
  { src: g289.url },
  { src: g51.url },
  { src: g292.url },
  { src: g35.url },
  { src: g364.url },
  { src: g239.url },
  { src: g329.url },
];

function useCountdown(target: Date) {
  const [now, setNow] = useState(() => new Date());
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = mounted ? Math.max(0, target.getTime() - now.getTime()) : 0;
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 1s ${delay}ms cubic-bezier(.22,1,.36,1), transform 1.1s ${delay}ms cubic-bezier(.22,1,.36,1)`,
      }}
    >
      {children}
    </div>
  );
}

function Sprig({ color = C.sage, className = "" }: { color?: string; className?: string }) {
  return (
    <svg className={className} width="120" height="22" viewBox="0 0 120 22" fill="none" aria-hidden="true">
      <path d="M2 11h44M74 11h44" stroke={color} strokeWidth="1" />
      <path d="M60 3c-5 3-5 13 0 16 5-3 5-13 0-16Z" fill={color} />
      <path d="M50 7c-1 4 2 8 7 8-1-4-3-7-7-8ZM70 7c1 4-2 8-7 8 1-4 3-7 7-8Z" fill={color} opacity="0.7" />
    </svg>
  );
}

function SectionTitle({ kicker, title, light = false }: { kicker?: string; title: string; light?: boolean }) {
  return (
    <div className="text-center mb-12">
      {kicker && (
        <div className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: light ? "#E9C7A0" : C.coral }}>
          {kicker}
        </div>
      )}
      <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl italic text-balance" style={{ color: light ? "#fff" : C.olive }}>
        {title}
      </h2>
      <Sprig className="mx-auto mt-5" color={light ? "#C9CFA5" : C.sage} />
    </div>
  );
}

function GabySaulInvitation() {
  const [entered, setEntered] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: C.cream, color: C.text }}>
      <div
        className="fixed top-0 left-0 h-[2px] z-50 transition-[width] duration-150"
        style={{ width: `${progress * 100}%`, background: `linear-gradient(90deg, ${C.coral}, ${C.orange})` }}
      />
      <MusicButton entered={entered} />
      {!entered && <Splash onEnter={() => setEntered(true)} />}

      <Hero />
      <Welcome />
      <Story />
      <Parents />
      <Gallery />
      <EventDetails />
      <DressCode />
      <Timeline />
      <Rsvp />
      <GiftRegistry />
      <Stay />
      <SocialWall />
      <Faq />
      <ThankYou />
    </div>
  );
}

/* ---------------- MÚSICA ---------------- */
function MusicButton({ entered }: { entered: boolean }) {
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const sendCommand = (action: string) => {
    iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func: action, args: [] }), "*");
  };

  useEffect(() => {
    if (entered) {
      sendCommand("playVideo");
      setPlaying(true);
    }
  }, [entered]);

  return (
    <>
      <iframe
        ref={iframeRef}
        title="Música de fondo"
        src={`https://www.youtube.com/embed/${YOUTUBE_SONG_ID}?enablejsapi=1&loop=1&playlist=${YOUTUBE_SONG_ID}&controls=0&modestbranding=1`}
        allow="autoplay"
        style={{ position: "fixed", width: 1, height: 1, opacity: 0, pointerEvents: "none", border: 0 }}
      />
      <button
        onClick={() => {
          sendCommand(playing ? "pauseVideo" : "playVideo");
          setPlaying(!playing);
        }}
        aria-label={playing ? "Pausar música" : "Reproducir música"}
        className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        style={{ background: C.burgundy }}
      >
        {playing ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        )}
      </button>
    </>
  );
}

/* ---------------- SPLASH ---------------- */
function Splash({ onEnter }: { onEnter: () => void }) {
  const [fading, setFading] = useState(false);
  return (
    <div
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center text-center px-6 transition-opacity duration-700 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ background: C.oliveDeep }}
    >
      <img src={g329.url} alt="" className="absolute inset-0 w-full h-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(58,68,40,0.72), rgba(40,46,28,0.55) 55%, rgba(30,34,20,0.8))" }} />
      <div className="relative z-10 max-w-lg">
        <div className="text-white/85 mb-6 text-xs tracking-[0.35em] uppercase">24 · Abril · 2027</div>
        <h1 className="font-serif italic text-6xl sm:text-7xl md:text-8xl text-white leading-[0.95] mb-4">
          Gaby
          <span className="font-script block text-5xl sm:text-6xl my-1 not-italic" style={{ color: C.orange }}>&</span>
          Saúl
        </h1>
        <p className="text-white/75 text-xs tracking-[0.25em] uppercase mb-10">Ciudad Juárez, Chihuahua</p>
        <p className="font-serif italic text-2xl sm:text-3xl text-white/95 mb-6">Estás invitado</p>
        <button
          onClick={() => {
            setFading(true);
            setTimeout(onEnter, 800);
          }}
          className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-white/95 font-sans text-sm tracking-[0.25em] uppercase hover:bg-white transition-all hover:gap-5"
          style={{ color: C.olive }}
        >
          Ingresa <span>→</span>
        </button>
      </div>
    </div>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  const slides = [
    { src: g51.url, pos: "center" },
    { src: g35.url, pos: "center" },
    { src: g108Principal.url, pos: "center" },
  ];
  const [idx, setIdx] = useState(0);
  const { days, hours, minutes, seconds } = useCountdown(WEDDING_DATE);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden" style={{ background: C.oliveDeep }}>
      {slides.map((s, i) => (
        <div key={s.src} className="absolute inset-0 transition-opacity duration-[2000ms] ease-out" style={{ opacity: i === idx ? 1 : 0 }}>
          <img
            src={s.src}
            alt="Gaby y Saúl"
            className="w-full h-full object-cover"
            style={{ objectPosition: s.pos, transform: i === idx ? "scale(1.06)" : "scale(1)", transition: "transform 8s ease-out" }}
            fetchPriority={i === 0 ? "high" : "auto"}
          />
        </div>
      ))}
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(20,24,12,0.35), rgba(30,36,18,0.25) 40%, rgba(40,46,24,0.7))" }} />

      <div className="relative z-10 h-full flex flex-col items-center justify-start pt-[9svh] text-center px-6 text-white">
        <Reveal delay={200}>
          <div className="text-white/90 text-xs tracking-[0.35em] uppercase mb-6">24 · Abril · 2027</div>
        </Reveal>
        <Reveal delay={400}>
          <h1 className="font-serif italic text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.95] drop-shadow-lg">
            Gaby
            <span className="font-script block text-5xl sm:text-6xl md:text-7xl my-1 not-italic" style={{ color: C.orange }}>&</span>
            Saúl
          </h1>
        </Reveal>
        <Reveal delay={700}>
          <p className="mt-6 max-w-md font-sans text-xs sm:text-sm tracking-[0.25em] uppercase text-white/85">
            Ciudad Juárez, Chihuahua
          </p>
        </Reveal>
        <Reveal delay={900}>
          <div className="mt-10 grid grid-cols-4 gap-3 sm:gap-5">
            {[
              { label: "Días", v: days },
              { label: "Hrs", v: hours },
              { label: "Min", v: minutes },
              { label: "Seg", v: seconds },
            ].map((t) => (
              <div key={t.label} className="text-center">
                <div className="font-serif text-3xl sm:text-5xl text-white tabular-nums">{String(t.v).padStart(2, "0")}</div>
                <div className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-white/70 mt-1">{t.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={1100}>
          <a
            href="#bienvenida"
            className="mt-10 inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-white/95 font-sans text-sm tracking-[0.2em] uppercase hover:bg-white transition-all hover:gap-5"
            style={{ color: C.olive }}
          >
            Ver invitación <span>→</span>
          </a>
        </Reveal>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((s, i) => (
          <button
            key={s.src}
            onClick={() => setIdx(i)}
            aria-label={`Foto ${i + 1}`}
            className="w-8 h-[2px] transition-all"
            style={{ backgroundColor: i === idx ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.35)" }}
          />
        ))}
      </div>
    </section>
  );
}

/* ---------------- BIENVENIDA ---------------- */
function Welcome() {
  return (
    <section id="bienvenida" className="py-24 md:py-32 px-6 text-center" style={{ background: C.cream }}>
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <Sprig className="mx-auto mb-8" />
          <p className="font-serif italic text-3xl md:text-4xl leading-snug text-balance" style={{ color: C.olive }}>
            La fortuna de coincidir, la bendición de amarnos y la promesa de permanecer.
          </p>
        </Reveal>
        <Reveal delay={150}>
          <p className="mt-6 text-lg" style={{ color: C.muted }}>Gracias por ser parte de nuestra historia.</p>
          <p className="mt-6 font-script text-4xl" style={{ color: C.burgundy }}>Gaby y Saúl</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- HISTORIA ---------------- */
function Story() {
  const paragraphs = [
    "Nuestros caminos ya se habían cruzado, pero fue en noviembre de 2019, entre amigos, música y baile, cuando empezó a escribirse nuestra historia. Descubrimos que compartíamos el gusto por el fútbol y, entre partidos, citas y risas, poco a poco comenzamos a disfrutar más de la compañía del otro.",
    "Desde entonces, han pasado siete años (y debo decir que han sido los años más felices de mi vida), en los que hemos compartido alegrías, retos, aventuras y sueños. Hemos crecido de la mano, aprendiendo a complementarnos y encontrando en el otro la tranquilidad y la felicidad de un amor que se siente como estar en casa.",
    "Después de tantas conversaciones imaginando nuestro futuro juntos, hoy, felices y agradecidos con Dios por habernos unido, planeamos nuestra boda y soñamos con todo lo bonito que aún nos queda por vivir.",
  ];
  return (
    <>
      <section className="py-24 md:py-32 px-6" style={{ background: C.sageSoft }}>
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <SectionTitle kicker="Nuestra historia" title="El camino que nos trajo aquí" />
          </Reveal>
          <div className="grid md:grid-cols-[5fr_6fr] gap-10 md:gap-16 items-center">
            <Reveal>
              <div className="relative max-w-md mx-auto md:max-w-none">
                <img
                  src={g169.url}
                  alt="Gaby y Saúl abrazados"
                  loading="lazy"
                  className="w-full aspect-[2/3] object-cover rounded-t-full shadow-xl"
                  style={{ border: `6px solid ${C.card}` }}
                />
                <img
                  src={g244.url}
                  alt="Gaby y Saúl sonriendo"
                  loading="lazy"
                  className="hidden sm:block absolute -bottom-8 -right-6 w-44 aspect-[3/2] object-cover rounded-sm shadow-xl"
                  style={{ border: `5px solid ${C.card}` }}
                />
              </div>
            </Reveal>
            <div className="space-y-5 text-base md:text-lg leading-relaxed" style={{ color: C.text }}>
              {paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 100}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-28 md:py-40 px-6 overflow-hidden" style={{ background: C.oliveDeep }}>
        <img src={g239.url} alt="Las manos de Gaby y Saúl al atardecer" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "rgba(40,30,20,0.5)" }} />
        <Reveal className="relative z-10 max-w-3xl mx-auto text-center">
          <p className="font-serif italic text-3xl md:text-5xl leading-tight text-white text-balance drop-shadow">
            ¡Quién diría que una invitación a jugar fútbol terminaría por hacernos formar un equipo para toda la vida!
          </p>
        </Reveal>
      </section>
    </>
  );
}

/* ---------------- PADRES ---------------- */
function Parents() {
  const groups = [
    { title: "Padres de la novia", names: ["Albar Hilario Fernández Betance", "Ana Gabriela Hernández Quintero"] },
    { title: "Padres del novio", names: ["Saúl Lemus Ríos", "Hilda Araceli Caldera Jaramillo"] },
  ];
  return (
    <section className="py-24 md:py-32 px-6" style={{ background: C.cream }}>
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionTitle kicker="Con amor" title="Nuestros padres" />
        </Reveal>
        <p className="text-center max-w-2xl mx-auto italic font-serif text-xl mb-14" style={{ color: C.muted }}>
          "Con la bendición de Dios y de nuestros padres, queremos compartir contigo este día tan especial."
        </p>
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 120}>
              <div className="rounded-sm p-8 text-center shadow-md h-full" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                <div className="text-xs tracking-[0.3em] uppercase mb-5" style={{ color: C.coral }}>{g.title}</div>
                {g.names.map((n) => (
                  <p key={n} className="font-serif text-xl leading-relaxed" style={{ color: C.olive }}>{n}</p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- GALERÍA ---------------- */
function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  const open = lightbox === null ? undefined : GALLERY[lightbox];
  const step = (d: number) => setLightbox((v) => (v === null ? v : (v + d + GALLERY.length) % GALLERY.length));

  return (
    <section className="py-24 md:py-32 overflow-hidden" style={{ background: C.sageSoft }}>
      <div className="px-6">
        <Reveal>
          <SectionTitle kicker="Galería" title="Momentos juntos" />
        </Reveal>
      </div>

      <Reveal delay={100}>
        <div className="relative max-w-7xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex touch-pan-y py-2">
              {GALLERY.map((g, i) => (
                <div key={g.src} className="pl-3 md:pl-5 shrink-0 grow-0">
                  <button
                    onClick={() => setLightbox(i)}
                    aria-label={`Ver foto ${i + 1} en grande`}
                    className="block overflow-hidden rounded-sm shadow-lg transition-opacity duration-500"
                    style={{ opacity: selected === i ? 1 : 0.7 }}
                  >
                    <img
                      src={g.src}
                      alt={`Gaby y Saúl, foto ${i + 1}`}
                      loading="lazy"
                      className="block h-[230px] sm:h-[340px] md:h-[460px] w-auto max-w-none"
                      style={{ aspectRatio: g.portrait ? "2 / 3" : "3 / 2" }}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
          {[
            { label: "Anterior", side: "left-2 md:left-4", glyph: "‹", fn: () => emblaApi?.scrollPrev() },
            { label: "Siguiente", side: "right-2 md:right-4", glyph: "›", fn: () => emblaApi?.scrollNext() },
          ].map((b) => (
            <button
              key={b.label}
              aria-label={b.label}
              onClick={b.fn}
              className={`absolute ${b.side} top-1/2 -translate-y-1/2 w-11 h-11 rounded-full shadow-lg flex items-center justify-center text-2xl`}
              style={{ background: C.card, color: C.olive, border: `1px solid ${C.border}` }}
            >
              {b.glyph}
            </button>
          ))}
        </div>
      </Reveal>

      <p className="text-center mt-6 text-xs tracking-[0.3em] uppercase tabular-nums" style={{ color: C.muted }}>
        {selected + 1} / {GALLERY.length}
      </p>

      {open && (
        <div className="fixed inset-0 bg-black/90 z-[70] flex items-center justify-center p-6" onClick={() => setLightbox(null)}>
          <button aria-label="Cerrar" className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white/10 text-white text-2xl" onClick={() => setLightbox(null)}>×</button>
          <button aria-label="Foto anterior" className="absolute left-3 md:left-8 w-12 h-12 rounded-full bg-white/10 text-white text-2xl" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
          <img src={open.src} alt="Gaby y Saúl" className="max-w-full max-h-[85vh] object-contain" />
          <button aria-label="Foto siguiente" className="absolute right-3 md:right-8 w-12 h-12 rounded-full bg-white/10 text-white text-2xl" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
        </div>
      )}
    </section>
  );
}

/* ---------------- CUÁNDO Y DÓNDE ---------------- */
function EventDetails() {
  const events = [CEREMONY, RECEPTION];
  // 24 abr 2027 18:00 → 25 abr 2027 02:00 (UTC-6)
  const calendar = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Boda Gaby & Saúl")}&dates=20270425T000000Z/20270425T080000Z&details=${encodeURIComponent("Ceremonia 6:00 pm en Parroquia Todos los Santos. Recepción 8:00 pm en Quinta Mariel Fernanda.")}&location=${encodeURIComponent(`${CEREMONY.place}, ${CEREMONY.address}`)}`;

  return (
    <section className="py-24 md:py-32 px-6" style={{ background: C.olive }}>
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <SectionTitle kicker="Detalles del evento" title="¿Cuándo y dónde?" light />
        </Reveal>
        <Reveal>
          <p className="text-center font-serif italic text-2xl md:text-3xl mb-12" style={{ color: "#F3E3C8" }}>
            Sábado 24 de abril de 2027
          </p>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {events.map((ev, i) => (
            <Reveal key={ev.label} delay={i * 120}>
              <article className="rounded-sm p-8 md:p-10 text-center shadow-xl h-full flex flex-col" style={{ background: C.card }}>
                <div className="text-4xl mb-3">{ev.icon}</div>
                <div className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: C.coral }}>{ev.label}</div>
                <div className="font-serif text-5xl italic mb-2" style={{ color: C.burgundy }}>{ev.time}</div>
                <h3 className="font-serif text-2xl mb-2" style={{ color: C.olive }}>{ev.place}</h3>
                <p className="text-sm mb-6 flex-1" style={{ color: C.muted }}>{ev.address}</p>
                <a
                  href={ev.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs tracking-[0.2em] uppercase rounded-full self-center text-white hover:opacity-90 transition-opacity"
                  style={{ background: C.olive }}
                >
                  Cómo llegar →
                </a>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <div className="text-center mt-10">
            <a href={calendar} target="_blank" rel="noopener noreferrer" className="text-sm tracking-[0.2em] uppercase text-white/90 hover:text-white underline underline-offset-8 decoration-white/40">
              + Añadir al calendario
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- DRESS CODE ---------------- */
function DressCode() {
  const avoid = [
    { name: "Blanco", color: "#FFFFFF" },
    { name: "Champagne", color: "#F1E2C6" },
    { name: "Beige claro", color: "#EADFCB" },
  ];
  return (
    <section className="py-24 md:py-32 px-6" style={{ background: C.cream }}>
      <div className="max-w-4xl mx-auto text-center">
        <Reveal>
          <SectionTitle kicker="Código de vestimenta" title="Formal de jardín" />
        </Reveal>
        <Reveal delay={100}>
          <p className="text-xs tracking-[0.35em] uppercase -mt-6 mb-10" style={{ color: C.muted }}>Garden Formal</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-5 max-w-2xl mx-auto mb-10">
          {[
            { icon: "👗", who: "Mujeres", what: "Vestido largo" },
            { icon: "🤵", who: "Hombres", what: "Traje formal" },
          ].map((d, i) => (
            <Reveal key={d.who} delay={150 + i * 100}>
              <div className="rounded-sm p-8 shadow-md h-full" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                <div className="text-5xl mb-3">{d.icon}</div>
                <div className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: C.coral }}>{d.who}</div>
                <p className="font-serif text-2xl italic" style={{ color: C.olive }}>{d.what}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={350}>
          <div className="max-w-2xl mx-auto rounded-sm p-8" style={{ background: C.sageSoft, border: `1px solid ${C.border}` }}>
            <p className="font-serif italic text-xl mb-5" style={{ color: C.olive }}>
              ¡Nos encantará verlas lucir sus mejores colores!
            </p>
            <p className="text-sm mb-5" style={{ color: C.text }}>
              Les pedimos únicamente evitar el blanco y sus tonalidades afines, incluyendo el champagne y el beige claro.
            </p>
            <div className="flex justify-center flex-wrap gap-3">
              {avoid.map((a) => (
                <span key={a.name} className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm" style={{ background: C.card, border: `1px solid ${C.border}`, color: C.text }}>
                  <span className="relative inline-block w-4 h-4 rounded-full" style={{ background: a.color, border: `1px solid ${C.muted}` }}>
                    <span className="absolute inset-0 flex items-center justify-center text-[10px] leading-none" style={{ color: C.burgundy }}>✕</span>
                  </span>
                  {a.name}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- ITINERARIO ---------------- */
function Timeline() {
  const items = [
    { time: "6:00 pm", title: "Ceremonia", place: "Parroquia Todos los Santos", icon: "⛪" },
    { time: "8:00 pm", title: "Cóctel de bienvenida", place: "Quinta Mariel Fernanda", icon: "🍸" },
    { time: "9:00 pm", title: "Recepción", place: "Quinta Mariel Fernanda", icon: "🥂" },
    { time: "9:20 pm", title: "Presentación", place: "", icon: "✨" },
    { time: "9:30 pm", title: "Cena", place: "", icon: "🍽️" },
    { time: "10:15 pm", title: "Brindis y vals", place: "", icon: "💃" },
  ];
  return (
    <section className="py-24 md:py-32 px-6" style={{ background: C.sageSoft }}>
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <SectionTitle kicker="Itinerario" title="Programa del día" />
        </Reveal>
        <div className="relative">
          <div className="absolute left-9 top-0 bottom-0 w-px" style={{ background: `linear-gradient(to bottom, ${C.sage}, transparent)` }} />
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 80}>
              <div className="relative flex items-center gap-5 mb-6 pl-2">
                <div className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center text-xl shadow-md shrink-0" style={{ background: C.card, border: `2px solid ${C.sage}` }}>
                  {it.icon}
                </div>
                <div className="flex-1 min-w-0 rounded-sm p-5 shadow-md" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                  <div className="text-xs tracking-[0.3em] uppercase" style={{ color: C.coral }}>{it.time}</div>
                  <h3 className="font-serif text-2xl italic" style={{ color: C.olive }}>{it.title}</h3>
                  {it.place && <p className="text-sm mt-0.5" style={{ color: C.muted }}>{it.place}</p>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- RSVP ---------------- */
function Choice<T extends string | number>({ value, options, onChange }: { value: T; options: { v: T; l: string }[]; onChange: (v: T) => void }) {
  return (
    <div className="flex gap-3">
      {options.map((o) => (
        <button
          type="button"
          key={String(o.v)}
          aria-pressed={value === o.v}
          onClick={() => onChange(o.v)}
          className="flex-1 py-3 rounded-sm text-sm tracking-wider uppercase border transition-colors"
          style={value === o.v ? { background: C.olive, color: "#fff", borderColor: C.olive } : { borderColor: C.border, color: C.muted }}
        >
          {o.l}
        </button>
      ))}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[11px] tracking-[0.3em] uppercase mb-2" style={{ color: C.coral }}>{label}</div>
      {children}
    </div>
  );
}

function Rsvp() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", attending: "yes" as "yes" | "no", transport: "no" as "yes" | "no", message: "" });
  const [guests, setGuests] = useState(1);
  const [allowed, setAllowed] = useState(2);
  const submit = useServerFn(submitRsvp);
  const lookup = useServerFn(lookupInvitationSendByToken);

  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get("i");
    if (!token) return;
    lookup({ data: { token } })
      .then((res) => {
        const row = res?.row;
        if (!row) return;
        const n = Math.min(10, Math.max(1, row.guests_allowed));
        setAllowed(n);
        setGuests(n);
        if (row.guest_name) setForm((f) => (f.name ? f : { ...f, name: row.guest_name ?? "" }));
      })
      .catch(() => {});
  }, [lookup]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const going = form.attending === "yes";
    const note = form.message.trim();
    const text =
      `Hola! Confirmo mi asistencia a la boda de Gaby y Saúl.\n` +
      `Nombre: ${form.name.trim()}\n` +
      `Asistencia: ${going ? "Sí" : "No"}` +
      (going ? `\nPersonas: ${guests}\nTransporte del hotel sede: ${form.transport === "yes" ? "Sí" : "No"}` : "") +
      (note ? `\nMensaje: ${note}` : "");
    const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    const stored = [going ? `[Transporte: ${form.transport === "yes" ? "Sí" : "No"}]` : "", note].filter(Boolean).join(" ");

    // Abrir WhatsApp solo cuando la confirmación ya quedó guardada.
    try {
      await submit({
        data: {
          invitation_slug: "gaby-saul",
          name: form.name.trim(),
          attending: form.attending,
          guests: going ? guests : 0,
          message: stored || null,
        },
      });
      setSubmitted(true);
      window.location.href = wa;
    } catch (err) {
      console.error(err);
      toast.error("No pudimos guardar tu confirmación. Intenta de nuevo.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="confirmar" className="py-24 md:py-32 px-6" style={{ background: C.cream }}>
      <div className="max-w-2xl mx-auto">
        <Reveal>
          <SectionTitle kicker="Confirmación" title="¿Nos acompañas?" />
        </Reveal>
        <Reveal>
          <p className="text-center -mt-4 mb-10" style={{ color: C.muted }}>
            Les agradeceremos que confirmen su asistencia a más tardar el <strong style={{ color: C.burgundy }}>{RSVP_DEADLINE}</strong>.
          </p>
        </Reveal>

        {submitted ? (
          <div className="text-center rounded-sm p-10 shadow-md" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <div className="text-5xl mb-4">💌</div>
            <h3 className="font-serif italic text-3xl mb-3" style={{ color: C.olive }}>¡Gracias, {form.name || "amig@"}!</h3>
            <p style={{ color: C.muted }}>Hemos recibido tu confirmación. Será un honor celebrar contigo.</p>
          </div>
        ) : (
          <Reveal>
            <form onSubmit={onSubmit} className="rounded-sm p-7 md:p-10 shadow-md space-y-6" style={{ background: C.card, border: `1px solid ${C.border}` }}>
              <Field label="Nombre completo">
                <input
                  required
                  maxLength={120}
                  aria-label="Nombre completo"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border-b border-[#D5D8BC] bg-transparent text-[#3B4229] outline-hidden py-2 focus:border-[#4D5935]"
                />
              </Field>
              <Field label="¿Asistirás?">
                <Choice
                  value={form.attending}
                  onChange={(v) => setForm({ ...form, attending: v })}
                  options={[{ v: "yes", l: "Sí, asistiré" }, { v: "no", l: "No puedo" }]}
                />
              </Field>
              {form.attending === "yes" && (
                <>
                  <Field label="Número de personas">
                    <Choice
                      value={guests}
                      onChange={setGuests}
                      options={Array.from({ length: allowed }, (_, i) => ({ v: i + 1, l: String(i + 1) }))}
                    />
                  </Field>
                  <Field label="¿Usarás el transporte del hotel sede?">
                    <Choice
                      value={form.transport}
                      onChange={(v) => setForm({ ...form, transport: v })}
                      options={[{ v: "yes", l: "Sí" }, { v: "no", l: "No" }]}
                    />
                    <p className="text-xs mt-2" style={{ color: C.muted }}>
                      Cortesía de los novios: del hotel sede a la ceremonia y a la quinta, y de regreso al hotel.
                    </p>
                  </Field>
                </>
              )}
              <Field label="Mensaje para los novios">
                <textarea
                  rows={3}
                  maxLength={400}
                  aria-label="Mensaje para los novios"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-[#D5D8BC] bg-transparent text-[#3B4229] outline-hidden p-3 rounded-sm resize-none focus:border-[#4D5935]"
                />
              </Field>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 text-white tracking-[0.2em] uppercase text-xs rounded-full hover:opacity-90 transition-opacity disabled:opacity-60"
                style={{ background: C.burgundy }}
              >
                {submitting ? "Enviando..." : "Enviar confirmación"}
              </button>
              <p className="text-center text-xs" style={{ color: C.muted }}>
                Al enviar se abrirá WhatsApp ({WHATSAPP_DISPLAY}) con tu confirmación.
              </p>
            </form>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------------- REGALOS ---------------- */
function GiftRegistry() {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CLABE);
      toast.success("CLABE copiada");
    } catch {
      toast.error("No se pudo copiar. Mantén presionado el número para copiarlo.");
    }
  };
  const cardStyle = { background: C.card, border: `1px solid ${C.border}` };
  return (
    <section className="py-24 md:py-32 px-6" style={{ background: C.sageSoft }}>
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <SectionTitle kicker="Con cariño" title="Mesa de regalos" />
        </Reveal>
        <Reveal>
          <div className="max-w-2xl mx-auto text-center space-y-4 mb-12" style={{ color: C.text }}>
            <p className="font-serif italic text-xl">
              Nuestra mayor alegría será compartir este día tan especial contigo. Con el corazón lleno de gratitud, agradecemos cada detalle, cada muestra de cariño y cada buen deseo.
            </p>
            <p className="text-sm" style={{ color: C.muted }}>
              Si deseas tener algún detalle con nosotros, podrás hacerlo mediante transferencia interbancaria, PayPal o depositando un sobre en el buzón que estará disponible durante la recepción.
            </p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          <Reveal>
            <div className="rounded-sm p-7 text-center shadow-md h-full flex flex-col" style={cardStyle}>
              <div className="text-4xl mb-3">🏦</div>
              <h3 className="font-serif text-2xl italic mb-3" style={{ color: C.olive }}>Transferencia</h3>
              <p className="text-sm" style={{ color: C.text }}>Ana Gabriela Fernandez Hernandez</p>
              <p className="text-sm mb-3" style={{ color: C.muted }}>Santander</p>
              <p className="text-[11px] tracking-[0.3em] uppercase" style={{ color: C.coral }}>CLABE</p>
              <p className="font-mono text-sm break-all mb-5 flex-1" style={{ color: C.text }}>{CLABE}</p>
              <button onClick={copy} className="px-6 py-3 text-xs tracking-[0.2em] uppercase rounded-full self-center" style={{ border: `1px solid ${C.olive}`, color: C.olive }}>
                Copiar CLABE
              </button>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-sm p-7 text-center shadow-md h-full flex flex-col" style={cardStyle}>
              <div className="text-4xl mb-3">💳</div>
              <h3 className="font-serif text-2xl italic mb-3" style={{ color: C.olive }}>PayPal</h3>
              <p className="text-sm mb-5 flex-1" style={{ color: C.muted }}>Envía tu detalle de forma segura desde cualquier lugar.</p>
              <a href={PAYPAL_URL} target="_blank" rel="noopener noreferrer" className="px-6 py-3 text-xs tracking-[0.2em] uppercase rounded-full self-center text-white" style={{ background: C.olive }}>
                Abrir PayPal →
              </a>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="rounded-sm p-7 text-center shadow-md h-full flex flex-col" style={cardStyle}>
              <div className="text-4xl mb-3">💌</div>
              <h3 className="font-serif text-2xl italic mb-3" style={{ color: C.olive }}>Buzón de sobres</h3>
              <p className="text-sm flex-1" style={{ color: C.muted }}>Encontrarás un buzón disponible durante la recepción.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- HOSPEDAJE Y TRANSPORTE ---------------- */
function Stay() {
  return (
    <section className="py-24 md:py-32 px-6" style={{ background: C.cream }}>
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <SectionTitle kicker="Hospedaje y transporte" title="Dónde quedarte" />
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {HOTELS.map((h, i) => (
            <Reveal key={h.name} delay={i * 100}>
              <div
                className="rounded-sm p-7 shadow-md h-full flex flex-col"
                style={{ background: C.card, border: i === 0 ? `2px solid ${C.coral}` : `1px solid ${C.border}` }}
              >
                <div className="text-[11px] tracking-[0.3em] uppercase mb-3" style={{ color: i === 0 ? C.burgundy : C.muted }}>{h.tag}</div>
                <h3 className="font-serif text-2xl mb-3" style={{ color: C.olive }}>{h.name}</h3>
                <p className="text-sm mb-3 flex-1" style={{ color: C.muted }}>{h.address}</p>
                <a href={`tel:${h.phone.replace(/\s/g, "")}`} className="text-sm mb-4 tabular-nums" style={{ color: C.text }}>{h.phone}</a>
                <a
                  href={mapsSearch(`${h.name}, ${h.address}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs tracking-[0.2em] uppercase underline underline-offset-4"
                  style={{ color: C.olive }}
                >
                  Ver ubicación →
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <div className="mt-10 rounded-sm p-8 md:p-10 text-center max-w-3xl mx-auto" style={{ background: C.olive }}>
            <div className="text-4xl mb-3">🚐</div>
            <h3 className="font-serif italic text-2xl md:text-3xl text-white mb-3">Transporte cortesía de los novios</h3>
            <p className="text-white/85">
              El servicio de transporte del hotel sede a la ceremonia religiosa y a la quinta, así como el regreso al hotel al finalizar la recepción, será cortesía de los novios. Indícanos si lo usarás al confirmar tu asistencia.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- HASHTAG ---------------- */
function SocialWall() {
  return (
    <section className="py-24 md:py-28 px-6 text-center" style={{ background: C.sageSoft }}>
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <SectionTitle kicker="Comparte" title="Comparte tus fotos" />
          <p className="mb-8" style={{ color: C.muted }}>Etiquétanos y usa nuestro hashtag para verlas todas en un mismo lugar.</p>
          <div className="inline-block text-white text-2xl sm:text-3xl md:text-4xl px-8 md:px-10 py-5 rounded-full shadow-md italic font-serif" style={{ background: `linear-gradient(135deg, ${C.coral}, ${C.orange})` }}>
            {HASHTAG}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
function Faq() {
  const items = [
    { q: "¿Puedo llevar a mis pequeños?", a: "Con mucho cariño, hemos reservado esta celebración exclusivamente para adultos. ¡Esperamos que puedan disfrutar de una noche para ustedes!" },
    { q: "¿Hasta cuándo puedo confirmar mi asistencia?", a: `Les agradeceremos que confirmen su asistencia a más tardar el ${RSVP_DEADLINE}, ya que esto nos ayudará muchísimo con la organización.` },
    { q: "¿Qué pasa si confirmé mi asistencia y ya no puedo acudir?", a: "Los imprevistos son parte de la vida. Si sus planes cambian, les agradeceremos mucho que nos avisen con anticipación." },
    { q: "¿Hay estacionamiento?", a: "¡Claro! El lugar de nuestra recepción cuenta con un amplio estacionamiento." },
    { q: "¿La celebración será al aire libre?", a: "¡Así es! Celebraremos en un hermoso jardín, rodeados de naturaleza y bajo las estrellas. Les recomendamos llevar calzado cómodo y, en caso de ser necesario, algo ligero para abrigarse si refresca durante la noche." },
    { q: "¿Habrá servicio de transporte?", a: "¡Por supuesto! Para su comodidad, el servicio de transporte del hotel sede a la ceremonia religiosa y a la quinta, así como el regreso al hotel al finalizar la recepción, será cortesía de los novios. Les pedimos que nos indiquen si desean hacer uso de este servicio al confirmar su asistencia." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 md:py-32 px-6" style={{ background: C.cream }}>
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <SectionTitle kicker="FAQ" title="Preguntas frecuentes" />
        </Reveal>
        <div className="space-y-3">
          {items.map((it, i) => (
            <Reveal key={it.q} delay={i * 60}>
              <div className="rounded-sm overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="w-full flex items-center justify-between p-5 text-left">
                  <span className="font-serif text-xl pr-4" style={{ color: C.olive }}>{it.q}</span>
                  <span className="text-2xl shrink-0" style={{ color: C.coral }}>{open === i ? "−" : "+"}</span>
                </button>
                {open === i && (
                  <p className="px-5 pb-5 text-sm leading-relaxed" style={{ color: C.muted }}>{it.a}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- GRACIAS ---------------- */
function ThankYou() {
  return (
    <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden" style={{ background: C.oliveDeep }}>
      <img src={g270.url} alt="Gaby y Saúl al atardecer" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "60% center" }} loading="lazy" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(30,24,16,0.45), rgba(40,30,20,0.75))" }} />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 text-white">
        <Reveal>
          <div className="text-white/85 text-xs tracking-[0.35em] uppercase mb-6">Gracias</div>
        </Reveal>
        <Reveal delay={200}>
          <p className="font-serif italic text-3xl md:text-5xl max-w-3xl leading-tight text-balance">
            Gracias por acompañarnos con su cariño, sus oraciones y sus buenos deseos en el comienzo de nuestro matrimonio.
          </p>
        </Reveal>
        <Reveal delay={400}>
          <p className="mt-8 text-white/85 italic font-serif text-xl">Con mucho cariño,</p>
          <div className="mt-2 font-script text-6xl md:text-7xl" style={{ color: "#F7B37A" }}>Gaby y Saúl</div>
        </Reveal>
        <Reveal delay={600}>
          <div className="mt-8 text-xs tracking-[0.4em] uppercase text-white/70">24 · 04 · 2027</div>
        </Reveal>
      </div>
    </section>
  );
}
