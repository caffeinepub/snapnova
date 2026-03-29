import {
  Camera,
  Captions,
  ChevronRight,
  Clock,
  Contrast,
  Crop,
  Download,
  Film,
  Hash,
  Heart,
  Layers,
  LayoutGrid,
  Menu,
  Music,
  Pause,
  Play,
  Scissors,
  Share2,
  SkipBack,
  SkipForward,
  Sliders,
  Smartphone,
  Sparkles,
  Star,
  Sun,
  TrendingUp,
  Type,
  UserX,
  Wand2,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Intersection Observer hook ──────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

// ─── Background streaks ───────────────────────────────────────────────────────
function BackgroundStreaks() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
    >
      <div
        className="absolute"
        style={{
          top: "-20%",
          left: "30%",
          width: "800px",
          height: "800px",
          background:
            "radial-gradient(ellipse at center, rgba(139,92,246,0.15) 0%, transparent 70%)",
          transform: "rotate(-20deg)",
        }}
      />
      <div
        className="absolute"
        style={{
          top: "20%",
          right: "-10%",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(ellipse at center, rgba(59,130,246,0.12) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute"
        style={{
          bottom: "10%",
          left: "-5%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(ellipse at center, rgba(236,72,153,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute"
        style={{
          top: "5%",
          left: "15%",
          width: "2px",
          height: "300px",
          background:
            "linear-gradient(180deg, transparent, rgba(139,92,246,0.6), transparent)",
          transform: "rotate(-25deg)",
          filter: "blur(1px)",
        }}
      />
      <div
        className="absolute"
        style={{
          top: "15%",
          right: "20%",
          width: "1px",
          height: "200px",
          background:
            "linear-gradient(180deg, transparent, rgba(59,130,246,0.5), transparent)",
          transform: "rotate(20deg)",
          filter: "blur(1px)",
        }}
      />
      <div
        className="absolute"
        style={{
          top: "40%",
          left: "5%",
          width: "1px",
          height: "250px",
          background:
            "linear-gradient(180deg, transparent, rgba(167,139,250,0.4), transparent)",
          transform: "rotate(-15deg)",
          filter: "blur(1px)",
        }}
      />
      <div
        className="absolute"
        style={{
          top: "60%",
          right: "10%",
          width: "2px",
          height: "200px",
          background:
            "linear-gradient(180deg, transparent, rgba(236,72,153,0.3), transparent)",
          transform: "rotate(30deg)",
          filter: "blur(1px)",
        }}
      />
    </div>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────
function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    "Home",
    "Features",
    "Templates",
    "AI Tools",
    "Music",
    "Download",
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4"
      data-ocid="header.section"
    >
      <nav
        className="glass rounded-2xl w-full max-w-6xl flex items-center justify-between px-5 py-3 transition-all"
        style={{
          boxShadow: scrolled
            ? "0 0 0 1px rgba(167,139,250,0.3), 0 8px 32px rgba(139,92,246,0.2)"
            : "0 0 0 1px rgba(167,139,250,0.15)",
        }}
      >
        <a
          href="#home"
          className="flex items-center gap-2.5"
          data-ocid="nav.link"
        >
          <img
            src="/assets/generated/snapnova-logo-transparent.dim_400x400.png"
            alt="SnapNova"
            className="w-9 h-9 object-contain"
          />
          <span
            className="font-display font-bold text-lg"
            style={{
              background: "linear-gradient(135deg, #A78BFA, #60A5FA)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            SnapNova
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                className="text-sm transition-colors"
                style={{ color: link === "Features" ? "#A78BFA" : "#C9CBD6" }}
                data-ocid="nav.link"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="hidden md:flex items-center gap-2 text-white text-sm font-semibold rounded-full px-5 py-2 gradient-btn transition-all hover:scale-105"
            style={{ boxShadow: "0 0 16px rgba(139,92,246,0.4)" }}
            data-ocid="nav.primary_button"
          >
            <Download className="w-4 h-4" />
            Download Now
          </button>
          <button
            type="button"
            className="md:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="glass absolute top-20 left-4 right-4 rounded-2xl p-5 flex flex-col gap-3"
          data-ocid="nav.modal"
        >
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="text-sm py-2 border-b"
              style={{
                color: "#C9CBD6",
                borderColor: "rgba(167,139,250,0.15)",
              }}
              onClick={() => setMobileOpen(false)}
              data-ocid="nav.link"
            >
              {link}
            </a>
          ))}
          <button
            type="button"
            className="mt-2 text-white text-sm font-semibold rounded-full px-5 py-2.5 gradient-btn"
            data-ocid="nav.primary_button"
          >
            Download Now
          </button>
        </div>
      )}
    </header>
  );
}

// ─── Phone Mockup ─────────────────────────────────────────────────────────────
const PHONE_TOOLS = [
  { icon: Scissors, label: "Trim" },
  { icon: Layers, label: "Layer" },
  { icon: Sparkles, label: "AI" },
  { icon: Music, label: "Music" },
  { icon: Type, label: "Text" },
];

const PHONE_TRACKS = [
  { color: "#8B5CF6", label: "Video", w: "70%" },
  { color: "#3B82F6", label: "Audio", w: "90%" },
  { color: "#EC4899", label: "FX", w: "45%" },
  { color: "#10B981", label: "Text", w: "55%" },
];

function PhoneMockup() {
  return (
    <div className="animate-float flex justify-center items-center">
      <div
        className="relative"
        style={{
          width: "260px",
          height: "520px",
          background: "linear-gradient(145deg, #1a1a2e, #0d0d1a)",
          borderRadius: "44px",
          border: "2px solid rgba(167,139,250,0.4)",
          boxShadow:
            "0 0 60px rgba(139,92,246,0.3), 0 0 120px rgba(59,130,246,0.15), inset 0 0 40px rgba(0,0,0,0.5)",
          padding: "12px",
        }}
      >
        <div
          className="relative w-full h-full overflow-hidden"
          style={{ background: "#08080f", borderRadius: "34px" }}
        >
          {/* Notch */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 rounded-b-xl"
            style={{ background: "#1a1a2e" }}
          />

          {/* App Header */}
          <div className="flex items-center justify-between px-4 pt-8 pb-2">
            <span className="text-xs font-bold" style={{ color: "#A78BFA" }}>
              SnapNova
            </span>
            <div className="flex gap-1.5">
              {["#8B5CF6", "#3B82F6", "#EC4899"].map((c) => (
                <div
                  key={c}
                  className="w-2 h-2 rounded-full"
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>

          {/* Video Preview */}
          <div
            className="mx-3 rounded-xl relative overflow-hidden"
            style={{
              height: "160px",
              background:
                "linear-gradient(135deg, #1e1040 0%, #0a2060 50%, #1e1040 100%)",
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(167,139,250,0.05) 20px)",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #8B5CF6, #3B82F6)",
                  boxShadow: "0 0 16px rgba(139,92,246,0.6)",
                }}
              >
                <Play className="w-4 h-4 text-white ml-0.5" />
              </div>
            </div>
            <div className="absolute bottom-2 left-3 right-3 flex items-center gap-2">
              <div
                className="flex-1 h-1 rounded-full"
                style={{ background: "rgba(255,255,255,0.15)" }}
              >
                <div
                  className="h-full rounded-full w-1/3"
                  style={{
                    background: "linear-gradient(90deg, #8B5CF6, #3B82F6)",
                  }}
                />
              </div>
              <span className="text-[9px]" style={{ color: "#A7AAB8" }}>
                0:24
              </span>
            </div>
          </div>

          {/* Timeline */}
          <div className="mx-3 mt-2">
            <div className="flex items-center justify-between mb-1">
              <span
                className="text-[9px] font-semibold"
                style={{ color: "#A78BFA" }}
              >
                TIMELINE
              </span>
              <div className="flex gap-1">
                <SkipBack className="w-3 h-3" style={{ color: "#A7AAB8" }} />
                <Play className="w-3 h-3" style={{ color: "#8B5CF6" }} />
                <SkipForward className="w-3 h-3" style={{ color: "#A7AAB8" }} />
              </div>
            </div>
            {PHONE_TRACKS.map((track) => (
              <div key={track.label} className="flex items-center gap-1.5 mb-1">
                <span className="text-[8px] w-7" style={{ color: "#A7AAB8" }}>
                  {track.label}
                </span>
                <div
                  className="flex-1 h-3 rounded-sm"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                >
                  <div
                    className="h-full rounded-sm"
                    style={{
                      width: track.w,
                      background: `linear-gradient(90deg, ${track.color}88, ${track.color}44)`,
                      border: `1px solid ${track.color}66`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom tools */}
          <div
            className="absolute bottom-0 left-0 right-0 px-3 pb-3 pt-2"
            style={{ background: "rgba(8,8,15,0.9)" }}
          >
            <div className="flex justify-around">
              {PHONE_TOOLS.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-0.5">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{
                      background: "rgba(139,92,246,0.2)",
                      border: "1px solid rgba(139,92,246,0.3)",
                    }}
                  >
                    <Icon
                      className="w-3.5 h-3.5"
                      style={{ color: "#A78BFA" }}
                    />
                  </div>
                  <span className="text-[7px]" style={{ color: "#A7AAB8" }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  const { ref, visible } = useReveal();
  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center pt-28 pb-20 px-4"
      data-ocid="hero.section"
    >
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <div
          className={`transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 text-xs font-semibold"
            style={{
              background: "rgba(139,92,246,0.15)",
              border: "1px solid rgba(139,92,246,0.3)",
              color: "#A78BFA",
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Video &amp; Photo Editor
          </div>
          <h1
            className="font-display font-extrabold leading-[1.05] tracking-tight mb-6"
            style={{ fontSize: "clamp(42px, 6vw, 72px)", color: "#F5F7FF" }}
          >
            TURN
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #A78BFA 0%, #60A5FA 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              MOMENTS
            </span>
            <br />
            INTO MAGIC
          </h1>
          <p
            className="mb-8 max-w-md"
            style={{ color: "#A7AAB8", fontSize: "15px", lineHeight: "1.7" }}
          >
            Professional video and photo editing with the power of AI. Trim,
            merge, add effects, remove backgrounds, and go viral — all in one
            futuristic app.
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <button
              type="button"
              className="flex items-center gap-2 text-white font-semibold rounded-full px-7 py-3.5 gradient-btn transition-all hover:scale-105"
              style={{
                boxShadow: "0 0 24px rgba(139,92,246,0.5)",
                fontSize: "15px",
              }}
              data-ocid="hero.primary_button"
            >
              <Zap className="w-4 h-4" />
              Try It Free
            </button>
            <button
              type="button"
              className="flex items-center gap-2 font-medium transition-colors hover:opacity-80"
              style={{ color: "#C9CBD6", fontSize: "15px" }}
              data-ocid="hero.secondary_button"
            >
              Learn More
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-8 mt-10">
            {[
              { val: "10M+", label: "Downloads" },
              { val: "4.9★", label: "App Rating" },
              { val: "50+", label: "AI Features" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="font-display font-bold text-xl"
                  style={{ color: "#A78BFA" }}
                >
                  {s.val}
                </div>
                <div className="text-xs" style={{ color: "#A7AAB8" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`flex justify-center transition-all duration-1000 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}

// ─── Section wrapper with reveal ─────────────────────────────────────────────
function RevealSection({
  children,
  className = "",
  id = "",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const { ref, visible } = useReveal();
  return (
    <section
      id={id}
      ref={ref}
      className={`transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </section>
  );
}

// ─── Section Heading ──────────────────────────────────────────────────────────
function SectionHeading({
  tag,
  title,
  subtitle,
}: {
  tag: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center mb-14">
      <div
        className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 text-xs font-bold tracking-widest uppercase"
        style={{
          background: "rgba(139,92,246,0.15)",
          border: "1px solid rgba(139,92,246,0.3)",
          color: "#A78BFA",
        }}
      >
        {tag}
      </div>
      <h2
        className="font-display font-extrabold tracking-tight mb-4"
        style={{ fontSize: "clamp(28px, 4vw, 48px)", color: "#F5F7FF" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="max-w-xl mx-auto"
          style={{ color: "#A7AAB8", fontSize: "15px", lineHeight: "1.7" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ─── Features Section ─────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: Film,
    title: "Advanced Video Editing",
    bullets: [
      "Multi-layer timeline",
      "Keyframe animations",
      "Smart transitions",
    ],
  },
  {
    icon: Sparkles,
    title: "Powerful AI Tools",
    bullets: ["Background removal", "Auto color grading", "Face retouching"],
  },
  {
    icon: LayoutGrid,
    title: "Templates & Effects",
    bullets: ["Cinematic filters", "Dynamic overlays", "Motion graphics"],
  },
];

function FeaturesSection() {
  return (
    <RevealSection id="features" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="Features"
          title="FEATURES"
          subtitle="Everything you need to create stunning content — from quick edits to cinematic masterpieces."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="rounded-3xl p-8 glow-card transition-all hover:scale-[1.02] cursor-default"
              style={{
                background:
                  "linear-gradient(135deg, rgba(139,92,246,0.08), rgba(59,130,246,0.05))",
                border: "1px solid rgba(167,139,250,0.2)",
              }}
              data-ocid={`features.card.${i + 1}`}
            >
              <div className="mb-6 flex justify-center">
                <div
                  className="w-16 h-16 hex-icon flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(139,92,246,0.3), rgba(59,130,246,0.3))",
                    boxShadow: "0 0 24px rgba(139,92,246,0.4)",
                  }}
                >
                  <f.icon className="w-7 h-7" style={{ color: "#A78BFA" }} />
                </div>
              </div>
              <h3
                className="text-center font-display font-bold text-lg mb-4"
                style={{ color: "#F5F7FF" }}
              >
                {f.title}
              </h3>
              <ul className="space-y-2">
                {f.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "#A7AAB8" }}
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "#8B5CF6" }}
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

// ─── AI Integration Section ───────────────────────────────────────────────────
const AI_TOOLS = [
  {
    icon: Wand2,
    title: "Auto Video Edit",
    desc: "AI analyzes your footage and creates a polished edit automatically with smart cuts and transitions.",
    color: "#8B5CF6",
  },
  {
    icon: UserX,
    title: "Background Remover",
    desc: "One-tap background removal for photos and videos. Perfect green screen without a studio.",
    color: "#3B82F6",
  },
  {
    icon: Captions,
    title: "Auto Subtitles",
    desc: "Speech-to-text generates captions in 50+ languages with perfect timing and style.",
    color: "#A78BFA",
  },
  {
    icon: TrendingUp,
    title: "Viral Score",
    desc: "AI predicts your content's virality and suggests improvements to maximize reach.",
    color: "#EC4899",
  },
  {
    icon: Hash,
    title: "Hashtag Generator",
    desc: "Smart hashtag suggestions based on your content to boost discoverability.",
    color: "#10B981",
  },
];

function AISection() {
  return (
    <RevealSection id="ai-tools" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="Artificial Intelligence"
          title="AI INTEGRATION"
          subtitle="Next-generation AI features that transform how you create and share content."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {AI_TOOLS.map((tool, i) => (
            <div
              key={tool.title}
              className="rounded-2xl p-6 glow-card transition-all hover:scale-[1.02] cursor-default"
              style={{
                background: "rgba(10,10,20,0.8)",
                border: `1px solid ${tool.color}33`,
              }}
              data-ocid={`ai.card.${i + 1}`}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background: `${tool.color}22`,
                  border: `1px solid ${tool.color}44`,
                }}
              >
                <tool.icon className="w-6 h-6" style={{ color: tool.color }} />
              </div>
              <h3
                className="font-display font-bold text-base mb-2"
                style={{ color: "#F5F7FF" }}
              >
                {tool.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#A7AAB8" }}
              >
                {tool.desc}
              </p>
            </div>
          ))}
          <div
            className="rounded-2xl p-6 flex flex-col items-center justify-center text-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(59,130,246,0.15))",
              border: "1px solid rgba(167,139,250,0.3)",
            }}
          >
            <Sparkles className="w-10 h-10 mb-3" style={{ color: "#A78BFA" }} />
            <p
              className="font-display font-bold text-base mb-1"
              style={{ color: "#F5F7FF" }}
            >
              +45 More AI Features
            </p>
            <p className="text-xs" style={{ color: "#A7AAB8" }}>
              New features added every month
            </p>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

// ─── Video Editing Tools Section ──────────────────────────────────────────────
const VIDEO_TOOLS = [
  { icon: Scissors, label: "Trim & Cut", desc: "Frame-precise trimming" },
  { icon: Layers, label: "Multi-Layer", desc: "Unlimited video tracks" },
  { icon: Zap, label: "Keyframes", desc: "Smooth animations" },
  { icon: Film, label: "Merge", desc: "Join clips seamlessly" },
];

const TIMELINE_CTRL_ICONS = [SkipBack, Pause, SkipForward];
const TIMELINE_CTRL_KEYS = ["skip-back", "pause", "skip-fwd"];

const TIMELINE_TRACKS = [
  {
    label: "V1",
    color: "#8B5CF6",
    segments: [
      [0, 60],
      [65, 100],
    ] as [number, number][],
  },
  { label: "V2", color: "#3B82F6", segments: [[20, 75]] as [number, number][] },
  { label: "A1", color: "#10B981", segments: [[0, 100]] as [number, number][] },
  {
    label: "FX",
    color: "#EC4899",
    segments: [
      [30, 55],
      [70, 90],
    ] as [number, number][],
  },
  {
    label: "TXT",
    color: "#F59E0B",
    segments: [
      [10, 40],
      [60, 80],
    ] as [number, number][],
  },
];

function VideoEditingSection() {
  return (
    <RevealSection className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="Video"
          title="VIDEO EDITING TOOLS"
          subtitle="Professional-grade tools that are surprisingly easy to use."
        />

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="grid grid-cols-2 gap-4">
            {VIDEO_TOOLS.map((tool) => (
              <div
                key={tool.label}
                className="rounded-2xl p-5 glow-card transition-all hover:scale-[1.02]"
                style={{
                  background: "rgba(10,10,20,0.9)",
                  border: "1px solid rgba(167,139,250,0.2)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{
                    background: "rgba(139,92,246,0.2)",
                    border: "1px solid rgba(139,92,246,0.3)",
                  }}
                >
                  <tool.icon className="w-5 h-5" style={{ color: "#A78BFA" }} />
                </div>
                <div
                  className="font-semibold text-sm mb-1"
                  style={{ color: "#F5F7FF" }}
                >
                  {tool.label}
                </div>
                <div className="text-xs" style={{ color: "#A7AAB8" }}>
                  {tool.desc}
                </div>
              </div>
            ))}
          </div>

          <div
            className="rounded-3xl p-6"
            style={{
              background: "rgba(8,8,15,0.95)",
              border: "1px solid rgba(167,139,250,0.25)",
              boxShadow: "0 0 40px rgba(139,92,246,0.15)",
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span
                className="text-xs font-bold tracking-widest"
                style={{ color: "#A78BFA" }}
              >
                TIMELINE EDITOR
              </span>
              <div className="flex gap-2">
                {TIMELINE_CTRL_ICONS.map((Icon, i) => (
                  <div
                    key={TIMELINE_CTRL_KEYS[i]}
                    className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer"
                    style={{ background: "rgba(139,92,246,0.2)" }}
                  >
                    <Icon
                      className="w-3.5 h-3.5"
                      style={{ color: "#A78BFA" }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex mb-2">
              <div className="w-12" />
              <div className="flex-1 flex justify-between">
                {["0:00", "0:05", "0:10", "0:15", "0:20", "0:25"].map((t) => (
                  <span
                    key={t}
                    className="text-[9px]"
                    style={{ color: "#A7AAB8" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {TIMELINE_TRACKS.map((track) => (
              <div key={track.label} className="flex items-center gap-2 mb-2">
                <span
                  className="text-[10px] w-8 text-right font-mono"
                  style={{ color: "#A7AAB8" }}
                >
                  {track.label}
                </span>
                <div
                  className="flex-1 h-5 rounded relative"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  {track.segments.map(([start, end]) => (
                    <div
                      key={`${track.label}-${start}`}
                      className="absolute top-0.5 bottom-0.5 rounded-sm"
                      style={{
                        left: `${start}%`,
                        width: `${end - start}%`,
                        background: `linear-gradient(90deg, ${track.color}99, ${track.color}55)`,
                        border: `1px solid ${track.color}66`,
                      }}
                    />
                  ))}
                  <div
                    className="absolute top-0 bottom-0 w-0.5"
                    style={{ left: "38%", background: "rgba(255,255,255,0.6)" }}
                  />
                </div>
              </div>
            ))}

            <div
              className="mt-3 pt-3 flex items-center gap-2"
              style={{ borderTop: "1px solid rgba(167,139,250,0.1)" }}
            >
              <div
                className="w-2 h-2 rotate-45"
                style={{ background: "#F59E0B" }}
              />
              <span className="text-xs" style={{ color: "#A7AAB8" }}>
                Keyframe at 0:09 — Scale 1.2x, Opacity 80%
              </span>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

// ─── Photo Editing Section ────────────────────────────────────────────────────
const PHOTO_FILTERS = [
  { name: "Original", hue: "0", sat: "1" },
  { name: "Vivid", hue: "10", sat: "1.8" },
  { name: "Warm", hue: "30", sat: "1.3" },
  { name: "Cool", hue: "200", sat: "1.2" },
  { name: "Mono", hue: "0", sat: "0" },
  { name: "Drama", hue: "270", sat: "0.8" },
];

const PHOTO_CONTROLS = [
  { icon: Sun, label: "Brightness", val: 65, color: "#F59E0B" },
  { icon: Contrast, label: "Contrast", val: 45, color: "#8B5CF6" },
  { icon: Sliders, label: "Saturation", val: 72, color: "#3B82F6" },
  { icon: Sparkles, label: "Clarity", val: 38, color: "#10B981" },
  { icon: Crop, label: "Sharpness", val: 55, color: "#EC4899" },
];

const PHOTO_TOOL_ITEMS = [
  { icon: Crop, label: "Crop" },
  { icon: Sliders, label: "Adjust" },
  { icon: Sparkles, label: "Enhance" },
  { icon: Camera, label: "Retouch" },
];

function PhotoEditingSection() {
  return (
    <RevealSection className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="Photo"
          title="PHOTO EDITING"
          subtitle="Professional photo editing tools with one-tap presets and precise controls."
        />
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div
            className="rounded-3xl p-7"
            style={{
              background: "rgba(8,8,15,0.95)",
              border: "1px solid rgba(167,139,250,0.25)",
            }}
          >
            <h3
              className="font-display font-bold mb-5"
              style={{ color: "#F5F7FF" }}
            >
              Adjust Controls
            </h3>
            {PHOTO_CONTROLS.map((ctrl) => (
              <div key={ctrl.label} className="mb-4">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <ctrl.icon
                      className="w-4 h-4"
                      style={{ color: ctrl.color }}
                    />
                    <span className="text-sm" style={{ color: "#C9CBD6" }}>
                      {ctrl.label}
                    </span>
                  </div>
                  <span
                    className="text-xs font-mono"
                    style={{ color: "#A78BFA" }}
                  >
                    {ctrl.val}
                  </span>
                </div>
                <div
                  className="h-2 rounded-full relative"
                  style={{ background: "rgba(255,255,255,0.08)" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${ctrl.val}%`,
                      background: `linear-gradient(90deg, ${ctrl.color}88, ${ctrl.color})`,
                    }}
                  />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2"
                    style={{
                      left: `calc(${ctrl.val}% - 8px)`,
                      background: "#0d0d1f",
                      borderColor: ctrl.color,
                      boxShadow: `0 0 8px ${ctrl.color}88`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3
              className="font-display font-bold mb-5"
              style={{ color: "#F5F7FF" }}
            >
              Filter Presets
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {PHOTO_FILTERS.map((f, i) => (
                <div
                  key={f.name}
                  className="rounded-2xl overflow-hidden cursor-pointer transition-all hover:scale-105"
                  style={{
                    border:
                      i === 0
                        ? "2px solid #8B5CF6"
                        : "1px solid rgba(167,139,250,0.2)",
                    boxShadow:
                      i === 0 ? "0 0 16px rgba(139,92,246,0.4)" : "none",
                  }}
                  data-ocid={`photo.filter.${i + 1}`}
                >
                  <div
                    className="h-20"
                    style={{
                      background: `linear-gradient(135deg, hsl(${f.hue}deg ${Number.parseFloat(f.sat) * 40}% 30%), hsl(${Number.parseFloat(f.hue) + 60}deg ${Number.parseFloat(f.sat) * 30}% 20%))`,
                      filter: `saturate(${f.sat})`,
                    }}
                  />
                  <div
                    className="text-center py-1.5 text-xs"
                    style={{
                      color: i === 0 ? "#A78BFA" : "#A7AAB8",
                      background: "rgba(8,8,15,0.9)",
                    }}
                  >
                    {f.name}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-5">
              {PHOTO_TOOL_ITEMS.map((t) => (
                <div
                  key={t.label}
                  className="flex flex-col items-center gap-1.5 flex-1 py-3 rounded-xl cursor-pointer transition-all hover:scale-105"
                  style={{
                    background: "rgba(139,92,246,0.1)",
                    border: "1px solid rgba(139,92,246,0.2)",
                  }}
                >
                  <t.icon className="w-5 h-5" style={{ color: "#A78BFA" }} />
                  <span className="text-xs" style={{ color: "#A7AAB8" }}>
                    {t.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

// ─── Advanced Features ────────────────────────────────────────────────────────
const ADVANCED_FEATURES = [
  {
    icon: UserX,
    title: "Green Screen",
    desc: "Replace any background with professional chroma key technology. No studio required.",
    gradient: "from-purple-900/40 to-blue-900/40",
    color: "#8B5CF6",
  },
  {
    icon: Layers,
    title: "Masking",
    desc: "Precise object and shape masking with feathering controls for seamless compositing.",
    gradient: "from-blue-900/40 to-cyan-900/40",
    color: "#3B82F6",
  },
  {
    icon: Clock,
    title: "Slow Motion",
    desc: "Buttery smooth slow motion up to 0.1x speed with AI frame interpolation.",
    gradient: "from-pink-900/40 to-purple-900/40",
    color: "#EC4899",
  },
  {
    icon: Sliders,
    title: "Color Grading",
    desc: "Hollywood-grade color grading with LUT support and custom curve controls.",
    gradient: "from-emerald-900/40 to-blue-900/40",
    color: "#10B981",
  },
];

function AdvancedFeaturesSection() {
  return (
    <RevealSection className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="Advanced"
          title="ADVANCED FEATURES"
          subtitle="Cinema-grade capabilities in the palm of your hand."
        />
        <div className="grid sm:grid-cols-2 gap-5">
          {ADVANCED_FEATURES.map((f, i) => (
            <div
              key={f.title}
              className={`rounded-3xl p-7 bg-gradient-to-br ${f.gradient} glow-card transition-all hover:scale-[1.02] cursor-default`}
              style={{ border: `1px solid ${f.color}33` }}
              data-ocid={`advanced.card.${i + 1}`}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                style={{
                  background: `${f.color}22`,
                  border: `1px solid ${f.color}55`,
                }}
              >
                <f.icon className="w-6 h-6" style={{ color: f.color }} />
              </div>
              <h3
                className="font-display font-bold text-lg mb-2"
                style={{ color: "#F5F7FF" }}
              >
                {f.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#A7AAB8" }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

// ─── Templates Section ────────────────────────────────────────────────────────
const TEMPLATES = [
  {
    name: "Reels",
    icon: Film,
    colors: ["#8B5CF6", "#EC4899"] as [string, string],
    desc: "1080×1920 • 15-90s",
  },
  {
    name: "Shorts",
    icon: Zap,
    colors: ["#3B82F6", "#8B5CF6"] as [string, string],
    desc: "1080×1920 • <60s",
  },
  {
    name: "Birthday",
    icon: Star,
    colors: ["#F59E0B", "#EC4899"] as [string, string],
    desc: "Square & Story",
  },
  {
    name: "Love",
    icon: Heart,
    colors: ["#EC4899", "#8B5CF6"] as [string, string],
    desc: "Romantic vibes",
  },
  {
    name: "Trending",
    icon: TrendingUp,
    colors: ["#10B981", "#3B82F6"] as [string, string],
    desc: "Viral formats",
  },
];

function TemplatesSection() {
  return (
    <RevealSection id="templates" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="Templates"
          title="READY-MADE TEMPLATES"
          subtitle="Jump-start your content with professionally designed templates."
        />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {TEMPLATES.map((t, i) => (
            <div
              key={t.name}
              className="rounded-3xl overflow-hidden cursor-pointer transition-all hover:scale-105 hover:-translate-y-1"
              style={{
                border: "1px solid rgba(167,139,250,0.2)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
              }}
              data-ocid={`templates.item.${i + 1}`}
            >
              <div
                className="h-40 flex flex-col items-center justify-center gap-2 relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${t.colors[0]}44, ${t.colors[1]}44)`,
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${t.colors[0]}33, transparent 70%)`,
                  }}
                />
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center relative"
                  style={{
                    background: `linear-gradient(135deg, ${t.colors[0]}, ${t.colors[1]})`,
                    boxShadow: `0 0 24px ${t.colors[0]}66`,
                  }}
                >
                  <t.icon className="w-7 h-7 text-white" />
                </div>
                <span className="text-xs text-white/60 relative">{t.desc}</span>
              </div>
              <div
                className="py-3 text-center"
                style={{ background: "rgba(8,8,15,0.95)" }}
              >
                <span
                  className="font-display font-bold text-sm"
                  style={{ color: "#F5F7FF" }}
                >
                  {t.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

// ─── Music Section ────────────────────────────────────────────────────────────
const WAVEFORM_HEIGHTS = Array.from({ length: 40 }, (_, i) => {
  const h = 20 + Math.sin(i * 0.5) * 30 + Math.sin(i * 0.3) * 20;
  return Math.max(8, h);
});

function MusicSection() {
  return (
    <RevealSection id="music" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="Music"
          title="MUSIC & BEAT SYNC"
          subtitle="Sync your edits to the beat automatically. Choose from 10,000+ royalty-free tracks."
        />
        <div
          className="rounded-3xl p-8"
          style={{
            background: "rgba(8,8,15,0.95)",
            border: "1px solid rgba(167,139,250,0.25)",
            boxShadow: "0 0 40px rgba(139,92,246,0.15)",
          }}
        >
          <div className="flex items-center gap-5 mb-8">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{
                background: "linear-gradient(135deg, #8B5CF6, #3B82F6)",
                boxShadow: "0 0 20px rgba(139,92,246,0.5)",
              }}
            >
              <Music className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div
                className="font-display font-bold"
                style={{ color: "#F5F7FF" }}
              >
                Neon Dreams
              </div>
              <div className="text-sm" style={{ color: "#A7AAB8" }}>
                Electronic • 128 BPM • 3:24
              </div>
            </div>
            <div className="flex items-center gap-2">
              <SkipBack
                className="w-5 h-5 cursor-pointer"
                style={{ color: "#A7AAB8" }}
              />
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, #8B5CF6, #3B82F6)",
                  boxShadow: "0 0 16px rgba(139,92,246,0.5)",
                }}
              >
                <Play className="w-5 h-5 text-white ml-0.5" />
              </div>
              <SkipForward
                className="w-5 h-5 cursor-pointer"
                style={{ color: "#A7AAB8" }}
              />
            </div>
          </div>

          <div className="flex items-end justify-between h-20 gap-0.5 mb-4">
            {WAVEFORM_HEIGHTS.map((h, i) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: static waveform bars
                key={`bar-${i}`}
                className="flex-1 rounded-t-sm"
                style={{
                  height: `${h}%`,
                  background:
                    i / WAVEFORM_HEIGHTS.length < 0.38
                      ? "linear-gradient(180deg, #8B5CF6, #3B82F6)"
                      : "rgba(167,139,250,0.2)",
                }}
              />
            ))}
          </div>

          <div
            className="h-1.5 rounded-full mb-2"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <div
              className="h-full rounded-full"
              style={{
                width: "38%",
                background: "linear-gradient(90deg, #8B5CF6, #3B82F6)",
              }}
            />
          </div>
          <div
            className="flex justify-between text-xs"
            style={{ color: "#A7AAB8" }}
          >
            <span>1:18</span>
            <span>3:24</span>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
              style={{
                background: "rgba(139,92,246,0.2)",
                border: "1px solid rgba(139,92,246,0.4)",
                color: "#A78BFA",
              }}
            >
              <Zap className="w-4 h-4" />
              Beat Sync Active — 128 BPM
            </div>
            <span className="text-sm" style={{ color: "#A7AAB8" }}>
              Cuts auto-aligned to beats
            </span>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

// ─── Unleash Creativity ───────────────────────────────────────────────────────
const CREATIVITY_CARDS = [
  {
    icon: LayoutGrid,
    title: "500+ Templates",
    desc: "Ready-made styles for every platform and mood.",
    color: "#8B5CF6",
  },
  {
    icon: Music,
    title: "10K+ Music Tracks",
    desc: "Royalty-free music with beat-sync technology.",
    color: "#3B82F6",
  },
  {
    icon: Type,
    title: "Animated Text",
    desc: "100+ kinetic typography animations and stickers.",
    color: "#EC4899",
  },
];

const EDITOR_TOOLBAR_ICONS = [Scissors, Layers, Sparkles, Music, Share2];
const EDITOR_TOOLBAR_KEYS = [
  "scissors",
  "layers",
  "sparkles",
  "music",
  "share",
];

const EDITOR_TRACKS = ["V1", "V2", "V3", "A1", "A2", "FX"];
const EDITOR_COLORS = [
  "#8B5CF6",
  "#3B82F6",
  "#EC4899",
  "#10B981",
  "#F59E0B",
  "#A78BFA",
];

function UnleashSection() {
  return (
    <RevealSection className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading tag="Create" title="UNLEASH CREATIVITY" />
        <div className="grid md:grid-cols-3 gap-5 mb-8">
          {CREATIVITY_CARDS.map((c, i) => (
            <div
              key={c.title}
              className="rounded-3xl p-6 glow-card transition-all hover:scale-[1.02] cursor-default"
              style={{
                background: "rgba(10,10,20,0.8)",
                border: `1px solid ${c.color}33`,
              }}
              data-ocid={`creativity.card.${i + 1}`}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background: `${c.color}22`,
                  border: `1px solid ${c.color}44`,
                }}
              >
                <c.icon className="w-6 h-6" style={{ color: c.color }} />
              </div>
              <h3
                className="font-display font-bold text-base mb-2"
                style={{ color: "#F5F7FF" }}
              >
                {c.title}
              </h3>
              <p className="text-sm" style={{ color: "#A7AAB8" }}>
                {c.desc}
              </p>
            </div>
          ))}
        </div>

        <div
          className="rounded-3xl p-5 overflow-hidden"
          style={{
            background: "rgba(6,6,14,0.98)",
            border: "1px solid rgba(167,139,250,0.2)",
            boxShadow: "0 0 60px rgba(139,92,246,0.1)",
          }}
        >
          <div
            className="flex items-center gap-3 mb-4 pb-4"
            style={{ borderBottom: "1px solid rgba(167,139,250,0.1)" }}
          >
            <div className="flex gap-1.5">
              {["#8B5CF6", "#F59E0B", "#10B981"].map((c) => (
                <div
                  key={c}
                  className="w-3 h-3 rounded-full"
                  style={{ background: c }}
                />
              ))}
            </div>
            <span className="text-xs font-mono" style={{ color: "#A7AAB8" }}>
              SnapNova — project_final_v3.snap
            </span>
            <div className="ml-auto flex gap-2">
              {EDITOR_TOOLBAR_ICONS.map((Icon, i) => (
                <div
                  key={EDITOR_TOOLBAR_KEYS[i]}
                  className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer"
                  style={{
                    background: "rgba(139,92,246,0.15)",
                    border: "1px solid rgba(139,92,246,0.2)",
                  }}
                >
                  <Icon className="w-3.5 h-3.5" style={{ color: "#A78BFA" }} />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-12 gap-1">
            {EDITOR_TRACKS.map((track, ti) => {
              const color = EDITOR_COLORS[ti % EDITOR_COLORS.length];
              const segCount = 3 + (ti % 3);
              const segments = Array.from({ length: segCount }, (_, si) => ({
                key: `${track}-seg-${si}`,
                w: 15 + ((si * 7 + ti * 3) % 20),
                offset:
                  (si * 25 + ti * 8) % (85 - (15 + ((si * 7 + ti * 3) % 20))),
              }));
              return (
                <>
                  <div
                    key={`label-${track}`}
                    className="col-span-1 flex items-center"
                  >
                    <span
                      className="text-[10px] font-mono"
                      style={{ color: "#A7AAB8" }}
                    >
                      {track}
                    </span>
                  </div>
                  <div
                    key={`track-${track}`}
                    className="col-span-11 h-6 rounded relative flex gap-1"
                    style={{ background: "rgba(255,255,255,0.03)" }}
                  >
                    {segments.map((seg) => (
                      <div
                        key={seg.key}
                        className="absolute top-0.5 bottom-0.5 rounded-sm"
                        style={{
                          left: `${seg.offset}%`,
                          width: `${seg.w}%`,
                          background: `${color}44`,
                          border: `1px solid ${color}77`,
                        }}
                      />
                    ))}
                  </div>
                </>
              );
            })}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

// ─── Download CTA Section ─────────────────────────────────────────────────────
const STORE_BADGES = [
  { store: "App Store", icon: Smartphone, sub: "iOS 15+" },
  { store: "Google Play", icon: Play, sub: "Android 8+" },
];

function DownloadCTASection() {
  return (
    <RevealSection id="download" className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div
          className="rounded-3xl px-8 py-16 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(139,92,246,0.2), rgba(59,130,246,0.2))",
            border: "1px solid rgba(167,139,250,0.3)",
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(139,92,246,0.15), transparent 70%)",
            }}
          />
          <img
            src="/assets/generated/snapnova-logo-transparent.dim_400x400.png"
            alt="SnapNova"
            className="w-16 h-16 mx-auto mb-6 animate-pulse-glow rounded-full"
          />
          <h2
            className="font-display font-extrabold mb-4"
            style={{ fontSize: "clamp(28px, 4vw, 48px)", color: "#F5F7FF" }}
          >
            Ready to Create Magic?
          </h2>
          <p
            className="mb-8 max-w-lg mx-auto"
            style={{ color: "#A7AAB8", fontSize: "16px" }}
          >
            Join 10 million creators. Download SnapNova free and start turning
            your moments into magic today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <button
              type="button"
              className="flex items-center gap-2 text-white font-semibold rounded-full px-8 py-4 gradient-btn transition-all hover:scale-105 text-base"
              style={{ boxShadow: "0 0 32px rgba(139,92,246,0.5)" }}
              data-ocid="cta.primary_button"
            >
              <Download className="w-5 h-5" />
              Download Free
            </button>
          </div>
          <div className="flex gap-3 justify-center">
            {STORE_BADGES.map((s) => (
              <div
                key={s.store}
                className="flex items-center gap-3 rounded-2xl px-5 py-3 cursor-pointer transition-all hover:scale-105"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
                data-ocid="cta.button"
              >
                <s.icon className="w-7 h-7" style={{ color: "#A78BFA" }} />
                <div className="text-left">
                  <div className="text-[10px]" style={{ color: "#A7AAB8" }}>
                    Download on
                  </div>
                  <div className="font-bold text-sm text-white">{s.store}</div>
                  <div className="text-[9px]" style={{ color: "#A7AAB8" }}>
                    {s.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
const FOOTER_COLS = [
  {
    title: "Product",
    links: ["Features", "Templates", "AI Tools", "Pricing", "What's New"],
  },
  {
    title: "Company",
    links: ["About Us", "Blog", "Careers", "Press Kit", "Partners"],
  },
  {
    title: "Support",
    links: ["Help Center", "Tutorials", "Community", "Contact Us", "Status"],
  },
  {
    title: "Legal",
    links: [
      "Privacy Policy",
      "Terms of Service",
      "Cookie Policy",
      "GDPR",
      "Licenses",
    ],
  },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="pt-16 pb-8 px-4"
      style={{ borderTop: "1px solid rgba(167,139,250,0.15)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-5 gap-10 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src="/assets/generated/snapnova-logo-transparent.dim_400x400.png"
                alt="SnapNova"
                className="w-8 h-8 object-contain"
              />
              <span
                className="font-display font-bold text-base"
                style={{
                  background: "linear-gradient(135deg, #A78BFA, #60A5FA)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                SnapNova
              </span>
            </div>
            <p
              className="text-xs leading-relaxed mb-4"
              style={{ color: "#A7AAB8" }}
            >
              Turn Moments into Magic. The world&#39;s most advanced AI-powered
              video and photo editor.
            </p>
            <button
              type="button"
              className="text-white text-sm font-semibold rounded-full px-5 py-2.5 gradient-btn transition-all hover:scale-105"
              style={{ boxShadow: "0 0 16px rgba(139,92,246,0.35)" }}
              data-ocid="footer.primary_button"
            >
              Download Now
            </button>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h4
                className="font-display font-bold text-sm mb-4"
                style={{ color: "#F5F7FF" }}
              >
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#features"
                      className="text-xs transition-colors hover:text-white"
                      style={{ color: "#A7AAB8" }}
                      data-ocid="footer.link"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(167,139,250,0.1)" }}
        >
          <p className="text-xs" style={{ color: "#A7AAB8" }}>
            &copy; {year}. Built with{" "}
            <Heart className="inline w-3 h-3" style={{ color: "#EC4899" }} />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: "#A78BFA" }}
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs" style={{ color: "#A7AAB8" }}>
            SnapNova — &ldquo;Turn Moments into Magic&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen relative" style={{ background: "#05050A" }}>
      <BackgroundStreaks />
      <div className="relative" style={{ zIndex: 1 }}>
        <Header />
        <main>
          <HeroSection />
          <FeaturesSection />
          <AISection />
          <VideoEditingSection />
          <PhotoEditingSection />
          <AdvancedFeaturesSection />
          <TemplatesSection />
          <MusicSection />
          <UnleashSection />
          <DownloadCTASection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
