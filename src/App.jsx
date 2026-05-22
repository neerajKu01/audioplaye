import { useState, useEffect, useRef, useCallback } from "react";
import { Play, Pause, SkipBack, SkipForward, X, ChevronDown, ChevronUp, Minimize2 } from "lucide-react";

// ─── Dataset ──────────────────────────────────────────────────────────────────
const CATEGORIES = [
  {
    slug: "social-media-ai", name: "Social Media AI", color: "#A78BFA",
    icon: "🎬",
    contents: [
      { title: "AI Motivational Reel Banao Free Mein", slug: "_HL7l_62bUc", thumb: "https://v3b.fal.media/files/b/0a877b29/TC9Jbr_MBNoEJm5Mwhc2F.png" },
      { title: "Social Media Ke Liye Facts Video Banao", slug: "avZd1bSvqyE", thumb: "https://v3b.fal.media/files/b/0a877b28/7hy7WSculPFwQtcVu0BzN.png" },
      { title: "Instagram Ka Naya AI Feature", slug: "meVTqNn1P5A", thumb: "https://v3b.fal.media/files/b/0a877b2a/T6DpgH_xrEN15r1f3rqu-.png" },
      { title: "Ab Meta AI Karega Aapki Photo Edit", slug: "x3LsfGSP-Hk", thumb: "https://v3b.fal.media/files/b/0a877b29/Joql9g8WnlzhXj5sDCfN5.png" },
      { title: "AI Se Reel Banaye 1 Minute Mein", slug: "lfDxSj9xnmI", thumb: "https://v3b.fal.media/files/b/0a877b29/F5qaMZqTNvp4Z9KmprqEV.png" },
      { title: "Instagram AI Character Kaise Banaye", slug: "LX598gRezv4", thumb: "https://v3b.fal.media/files/b/0a877b28/r_1g2P1AnedS4SSN89vwG.png" },
      { title: "Trending 3D AI Photo Kaise Banaye", slug: "BDN_N-mAbkU", thumb: "https://v3b.fal.media/files/b/0a877b28/rKMuPZJCl1S9wIpP-knMt.png" },
      { title: "Social Media Content Ke Liye Best AI Tools", slug: "ogAG6GcmHjQ", thumb: "https://v3b.fal.media/files/b/0a877b29/M-Gw4R2hoRC29el9zQ-uI.png" },
      { title: "AI Tools Se Asani Se Content Creator Bano", slug: "mobK-kGDxWo", thumb: "https://v3b.fal.media/files/b/0a877b29/9kGHRX9Gj9OcEJwBuVDt1.png" },
      { title: "AI Ki Madad Se Faceless Videos Banao", slug: "6ZqxfloJ3Vk", thumb: "https://v3b.fal.media/files/b/0a877b28/y9MpZDuI2z1kZV_mNA2Qd.png" },
    ],
  },
  {
    slug: "ai-income", name: "AI Income", color: "#FB923C",
    icon: "💰",
    contents: [
      { title: "Yeh Free AI Tool Se Paise Kamao", slug: "TpW3QxwADgE", thumb: "https://v3b.fal.media/files/b/0a877b2e/SK5TdlG5x5Tc-KG29U_Jm.png" },
      { title: "AI Clone Se Paise Kamao", slug: "Wi9cKN6Fg1E", thumb: "https://v3b.fal.media/files/b/0a883ea8/MuPkcktStazw3ImTOJGIm.png" },
      { title: "Pictory AI Se Youtube Side Income Bann Sakta Hai?", slug: "mkGhOo_oB4o", thumb: "https://v3b.fal.media/files/b/0a877b2f/uOV2zrTv8yrsXW3v5nKX2.png" },
      { title: "DesiVocal Se Bharpur Paise Kamao", slug: "k-aVj_Geyvc", thumb: "https://v3b.fal.media/files/b/0a877b2e/MBiZLEvaN7FdmVqUDZcJR.png" },
      { title: "AI Se WordPress Plugin Banakar Paise Kamao", slug: "gUDRMsW3v1U", thumb: "https://v3b.fal.media/files/b/0a877b2f/RWn-4G0cCcDogRcsUuZHY.png" },
      { title: "Quick Money AI Se Kamao", slug: "I93GvazYTuc", thumb: "https://v3b.fal.media/files/b/0a877b2e/owJQOWUFlWuxa7HZuageT.png" },
      { title: "AI Hindi Story Se Youtube Pe Paise Kamao", slug: "ibI3RRJN0Wg", thumb: "https://v3b.fal.media/files/b/0a883f60/F8LDntc6q7xMdyJfjC17W.png" },
      { title: "Kya Hum AI Se Active Income Bana Sakta Hai?", slug: "TPtAAW3LSP4", thumb: "https://v3b.fal.media/files/b/0a877b2e/B7yW2SjAclyMReSqcYSfM.png" },
      { title: "Fiverr Par AI Se Paise Kamao", slug: "JrbFF30SHzc", thumb: "https://v3b.fal.media/files/b/0a883ea7/LOY5sDu5YgN2GaPpJXg5J.png" },
      { title: "AI Tool Se Side Business Shuru Karo!", slug: "VKpgO2FVXa0", thumb: "https://v3b.fal.media/files/b/0a877b2e/GuuKXPXsea-n1IM1VW6jt.png" },
    ],
  },
  {
    slug: "ai-essentials", name: "AI Essentials", color: "#34D399",
    icon: "🎓",
    contents: [
      { title: "50 Lakh Ki AI Course Bilkul Free!", slug: "DzCWyUCr9LQ", thumb: "https://v3b.fal.media/files/b/0a877b39/BhkweJb1D0L7oiuL4XdSo.png" },
      { title: "Google Ka AI Course 100% Free", slug: "kmHt5BHXYvU", thumb: "https://v3b.fal.media/files/b/0a877b3a/3rE_mrJr2af5XMJxEXuV_.png" },
      { title: "Nvidia Ka Free Generative AI Course", slug: "_w07HdQxuIw", thumb: "https://v3b.fal.media/files/b/0a877b3a/oD30ARDLlEDQxinlqQvwZ.png" },
      { title: "Data Annotation Projects WFH Ke Liye", slug: "ua-NkDcLneo", thumb: "https://v3b.fal.media/files/b/0a877b3a/36455BIBrDfyDFwJBbyzh.png" },
      { title: "5 Best Free AI Skills Courses", slug: "sAz94JQ6v4w", thumb: "https://v3b.fal.media/files/b/0a877b39/U9h2KU6HwQ1BX45INCy0y.png" },
      { title: "Indian Government Ka AI Course", slug: "5kQdqXsmnBc", thumb: "https://v3b.fal.media/files/b/0a877b39/zBWHk56rKEmLqmbWXN9N6.png" },
      { title: "Lakhon Kamao Yeh Course Karke", slug: "IoslCQQ4lcE", thumb: "https://v3b.fal.media/files/b/0a877b39/ZHWjXBXcErWgNiR2fz2na.png" },
      { title: "Crowdgen Platform Ka AI Training Jobs", slug: "SxtDXU_rM1s", thumb: "https://v3b.fal.media/files/b/0a877b3a/O9KNgQYUNIXrTjvwZWEmE.png" },
      { title: "EY Aur Microsoft Ka Free AI Course", slug: "gcOFJSc-lWs", thumb: "https://v3b.fal.media/files/b/0a877b3a/o4DNA97xHC1BixuETJS_J.png" },
    ],
  },
];

// ─── Utils ────────────────────────────────────────────────────────────────────
const getVideoId = (slug) => (slug || "").split("?")[0];
const fmt = (s) => {
  if (!s || isNaN(s) || s < 0) return "0:00";
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};
const getCat = (video) => CATEGORIES.find((c) => c.contents.some((v) => v.slug === video?.slug));

// ─── Styles ───────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #080810; color: #EEE8FF; font-family: 'DM Sans', sans-serif; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 3px; height: 3px; }
  ::-webkit-scrollbar-thumb { background: #2A2A3A; border-radius: 2px; }
  .hide-scroll { scrollbar-width: none; }
  .hide-scroll::-webkit-scrollbar { display: none; }
  button { font-family: inherit; cursor: pointer; border: none; outline: none; }
  .card-hover { transition: transform 0.22s ease, box-shadow 0.22s ease; }
  .card-hover:hover { transform: translateY(-5px); box-shadow: 0 16px 40px rgba(0,0,0,0.55) !important; }
  @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.1); } }
  @keyframes skipFlash { 0% { opacity:1; transform:scale(1); } 50% { opacity:0.6; transform:scale(1.15); } 100% { opacity:1; transform:scale(1); } }
  .skip-flash { animation: skipFlash 0.25s ease; }
`;

// ─── VideoCard ────────────────────────────────────────────────────────────────
function VideoCard({ video, cat, onClick }) {
  return (
    <div
      className="card-hover"
      onClick={() => onClick(video)}
      style={{
        width: 190, flexShrink: 0, cursor: "pointer",
        background: "#10101E", borderRadius: 14,
        overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)",
        boxShadow: "0 4px 16px rgba(0,0,0,0.35)",
      }}
    >
      <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden", background: "#1a1a2e" }}>
        <img
          src={video.thumb} alt={video.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.3s" }}
          onMouseEnter={e => e.target.style.transform = "scale(1.06)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"}
          onError={e => { e.target.style.display = "none"; }}
        />
        <div style={{
          position: "absolute", inset: 0, background: "linear-gradient(135deg, transparent 60%, rgba(0,0,0,0.5))",
          display: "flex", alignItems: "center", justifyContent: "center",
          opacity: 0, transition: "opacity 0.2s",
        }}
          onMouseEnter={e => e.currentTarget.style.opacity = "1"}
          onMouseLeave={e => e.currentTarget.style.opacity = "0"}
        >
          <div style={{
            width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,0.92)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Play size={16} color="#000" fill="#000" />
          </div>
        </div>
      </div>
      <div style={{ padding: "10px 11px 12px" }}>
        <span style={{
          display: "inline-block", fontSize: 9, fontWeight: 600, letterSpacing: 0.8,
          textTransform: "uppercase", color: cat.color, background: cat.color + "1A",
          borderRadius: 20, padding: "2px 7px", marginBottom: 6,
        }}>
          {cat.name}
        </span>
        <p style={{ fontSize: 12, fontWeight: 500, color: "#D8D2F0", lineHeight: 1.45,
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {video.title}
        </p>
      </div>
    </div>
  );
}

// ─── HomeScreen ───────────────────────────────────────────────────────────────
function HomeScreen({ onSelect, miniActive }) {
  return (
    <div style={{ minHeight: "100vh", background: "#080810", paddingBottom: miniActive ? 88 : 24 }}>
      {/* Header */}
      <div style={{
        padding: "18px 18px 14px", position: "sticky", top: 0, zIndex: 50,
        background: "rgba(8,8,16,0.88)", backdropFilter: "blur(18px)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: "linear-gradient(135deg, #FF4F3B 0%, #FF8C42 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Play size={16} color="white" fill="white" />
          </div>
          <div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 19, fontWeight: 800,
              color: "#EEE8FF", letterSpacing: -0.5, lineHeight: 1 }}>
              LearnAI
            </h1>
            <p style={{ fontSize: 11, color: "#5A5870", marginTop: 1 }}>AI Tutorials • Hindi</p>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
            {CATEGORIES.map(c => (
              <span key={c.slug} style={{
                fontSize: 10, fontWeight: 600, color: c.color, background: c.color + "18",
                borderRadius: 20, padding: "3px 9px", cursor: "pointer",
                border: `1px solid ${c.color}30`,
              }}>
                {c.icon}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Category Rows */}
      {CATEGORIES.map(cat => (
        <div key={cat.slug} style={{ marginTop: 28 }}>
          <div style={{ padding: "0 18px 14px", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>{cat.icon}</span>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 17, fontWeight: 700,
              color: "#EEE8FF", letterSpacing: -0.3 }}>
              {cat.name}
            </h2>
            <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${cat.color}40 0%, transparent 100%)` }} />
            <span style={{ fontSize: 11, color: "#5A5870" }}>{cat.contents.length} videos</span>
          </div>
          <div className="hide-scroll" style={{
            display: "flex", gap: 12, overflowX: "auto",
            paddingInline: 18, scrollSnapType: "x mandatory",
          }}>
            {cat.contents.map(v => (
              <div key={v.slug} style={{ scrollSnapAlign: "start" }}>
                <VideoCard video={v} cat={cat} onClick={onSelect} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── RelatedPanel ─────────────────────────────────────────────────────────────
function RelatedPanel({ videos, cat, onSelect, visible }) {
  return (
    <div style={{
      position: "absolute", bottom: 0, left: 0, right: 0,
      height: visible ? "58%" : "0%",
      transition: "height 0.38s cubic-bezier(0.4,0,0.2,1)",
      overflow: "hidden", borderRadius: "18px 18px 0 0",
      background: "rgba(8,8,18,0.96)", backdropFilter: "blur(24px)",
      borderTop: "1px solid rgba(255,255,255,0.08)", zIndex: 20,
    }}>
      {visible && (
        <div style={{ height: "100%", overflowY: "auto" }} className="hide-scroll">
          <div style={{ display: "flex", justifyContent: "center", padding: "10px 0 8px" }}>
            <div style={{ width: 36, height: 3, background: "#2A2A3A", borderRadius: 2 }} />
          </div>
          <div style={{ padding: "4px 16px 12px", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13 }}>{cat?.icon}</span>
            <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, color: "#EEE8FF" }}>
              {cat?.name}
            </span>
            <span style={{
              fontSize: 10, fontWeight: 600, color: cat?.color, background: cat?.color + "1A",
              borderRadius: 20, padding: "2px 8px", border: `1px solid ${cat?.color}30`,
            }}>
              {videos.length} more
            </span>
          </div>
          {videos.map(v => (
            <div key={v.slug} onClick={() => onSelect(v)} style={{
              display: "flex", gap: 11, padding: "9px 16px",
              cursor: "pointer", borderTop: "1px solid rgba(255,255,255,0.04)",
              transition: "background 0.15s",
            }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.04)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <img src={v.thumb} alt="" style={{ width: 88, height: 50, objectFit: "cover",
                borderRadius: 7, flexShrink: 0, background: "#1a1a2e" }} />
              <p style={{ fontSize: 13, color: "#C0BADD", lineHeight: 1.45, flex: 1, alignSelf: "center" }}>
                {v.title}
              </p>
            </div>
          ))}
          <div style={{ height: 16 }} />
        </div>
      )}
    </div>
  );
}

// ─── PlayerOverlay (controls on top of iframe) ────────────────────────────────
function PlayerOverlay({
  video, isPlaying, currentTime, duration, showRelated, relatedVideos, cat,
  apiReady, onTogglePlay, onSkip, onSeek, onClose, onMinimize, onToggleRelated, onSelectVideo,
  onDragStart, onDragMove, onDragEnd,
}) {
  const [ctrlsVisible, setCtrlsVisible] = useState(true);
  const ctrlsTimer = useRef(null);
  const [skipAnim, setSkipAnim] = useState(null); // 'fwd' | 'bwd'

  const resetTimer = useCallback(() => {
    setCtrlsVisible(true);
    clearTimeout(ctrlsTimer.current);
    ctrlsTimer.current = setTimeout(() => setCtrlsVisible(false), 3200);
  }, []);

  useEffect(() => { resetTimer(); return () => clearTimeout(ctrlsTimer.current); }, [video]);

  const handleSkip = (sec) => {
    onSkip(sec);
    setSkipAnim(sec > 0 ? "fwd" : "bwd");
    setTimeout(() => setSkipAnim(null), 350);
    resetTimer();
  };

  const progress = duration > 0 ? Math.min(currentTime / duration, 1) : 0;
  const ctrlOpacity = ctrlsVisible ? 1 : 0;

  return (
    <div
      style={{
        position: "absolute", inset: 0, zIndex: 10,
        display: "flex", flexDirection: "column",
        background: ctrlsVisible ? "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, transparent 25%, transparent 65%, rgba(0,0,0,0.85) 100%)" : "transparent",
        transition: "background 0.35s",
      }}
      onClick={resetTimer}
    >
      {/* Drag handle */}
      <div
        style={{ padding: "10px 0 6px", display: "flex", justifyContent: "center",
          cursor: "grab", touchAction: "none", userSelect: "none" }}
        onMouseDown={onDragStart} onTouchStart={onDragStart}
        onMouseMove={onDragMove} onTouchMove={onDragMove}
        onMouseUp={onDragEnd} onTouchEnd={onDragEnd} onMouseLeave={onDragEnd}
      >
        <div style={{ width: 44, height: 4, background: "rgba(255,255,255,0.35)", borderRadius: 2,
          opacity: ctrlOpacity, transition: "opacity 0.3s" }} />
      </div>

      {/* Top bar */}
      <div style={{
        display: "flex", alignItems: "center", padding: "2px 14px 10px",
        opacity: ctrlOpacity, transition: "opacity 0.3s",
      }}>
        <button onClick={(e) => { e.stopPropagation(); onMinimize(); }} style={{
          background: "rgba(0,0,0,0.35)", borderRadius: "50%", width: 34, height: 34,
          display: "flex", alignItems: "center", justifyContent: "center", color: "#EEE8FF",
          backdropFilter: "blur(8px)",
        }}>
          <Minimize2 size={17} />
        </button>
        <p style={{
          flex: 1, textAlign: "center", fontFamily: "'Syne', sans-serif",
          fontSize: 14, fontWeight: 600, color: "#EEE8FF",
          padding: "0 10px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}>
          {video?.title}
        </p>
        <button onClick={(e) => { e.stopPropagation(); onClose(); }} style={{
          background: "rgba(0,0,0,0.35)", borderRadius: "50%", width: 34, height: 34,
          display: "flex", alignItems: "center", justifyContent: "center", color: "#EEE8FF",
          backdropFilter: "blur(8px)",
        }}>
          <X size={17} />
        </button>
      </div>

      <div style={{ flex: 1 }} />

      {/* Center skip indicators */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center",
        justifyContent: "space-between", padding: "0 48px", pointerEvents: "none" }}>
        {skipAnim === "bwd" && (
          <div className="skip-flash" style={{ color: "rgba(255,255,255,0.9)", display: "flex",
            flexDirection: "column", alignItems: "center", gap: 4 }}>
            <SkipBack size={36} fill="white" />
            <span style={{ fontSize: 13, fontWeight: 600 }}>-10s</span>
          </div>
        )}
        <div style={{ flex: 1 }} />
        {skipAnim === "fwd" && (
          <div className="skip-flash" style={{ color: "rgba(255,255,255,0.9)", display: "flex",
            flexDirection: "column", alignItems: "center", gap: 4 }}>
            <SkipForward size={36} fill="white" />
            <span style={{ fontSize: 13, fontWeight: 600 }}>+10s</span>
          </div>
        )}
      </div>

      {/* Bottom controls */}
      <div style={{ padding: "0 14px 16px", opacity: ctrlOpacity, transition: "opacity 0.3s" }}>
        {/* Progress bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <span style={{ fontSize: 11, color: "#9A96B8", minWidth: 36, textAlign: "right" }}>{fmt(currentTime)}</span>
          <div
            style={{ flex: 1, height: 3, background: "rgba(255,255,255,0.15)", borderRadius: 2,
              cursor: "pointer", position: "relative" }}
            onClick={(e) => {
              e.stopPropagation();
              const r = e.currentTarget.getBoundingClientRect();
              onSeek((e.clientX - r.left) / r.width);
            }}
          >
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, borderRadius: 2,
              width: `${progress * 100}%`, background: "#FF4F3B", transition: "width 0.25s linear" }} />
            <div style={{
              position: "absolute", top: "50%", transform: "translateY(-50%)",
              left: `${progress * 100}%`, marginLeft: -6,
              width: 13, height: 13, borderRadius: "50%", background: "#FF4F3B",
              border: "2px solid white", transition: "left 0.25s linear",
            }} />
          </div>
          <span style={{ fontSize: 11, color: "#9A96B8", minWidth: 36 }}>{fmt(duration)}</span>
        </div>

        {/* Playback buttons */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 28 }}>
          <button
            onClick={(e) => { e.stopPropagation(); handleSkip(-10); }}
            style={{ background: "none", color: "#EEE8FF", width: 44, height: 44, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}
          >
            <SkipBack size={26} />
            <span style={{ position: "absolute", bottom: 4, right: 3, fontSize: 8, fontWeight: 700, color: "#FF4F3B" }}>10</span>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); onTogglePlay(); }}
            style={{
              width: 58, height: 58, borderRadius: "50%",
              background: "linear-gradient(135deg, #FF4F3B, #FF8C42)",
              color: "white", display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 4px 20px rgba(255,79,59,0.45)",
              transition: "transform 0.15s, box-shadow 0.15s",
            }}
            onMouseDown={e => e.currentTarget.style.transform = "scale(0.91)"}
            onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
          >
            {isPlaying ? <Pause size={24} fill="white" /> : <Play size={24} fill="white" />}
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); handleSkip(10); }}
            style={{ background: "none", color: "#EEE8FF", width: 44, height: 44, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}
          >
            <SkipForward size={26} />
            <span style={{ position: "absolute", bottom: 4, right: 3, fontSize: 8, fontWeight: 700, color: "#FF4F3B" }}>10</span>
          </button>
        </div>

        {/* API status + related toggle */}
        <div style={{ marginTop: 14, display: "flex", justifyContent: "center", gap: 10 }}>
          {!apiReady && (
            <span style={{ fontSize: 11, color: "#5A5870", padding: "5px 12px",
              background: "rgba(255,255,255,0.06)", borderRadius: 20 }}>
              Loading controls…
            </span>
          )}
          <button
            onClick={(e) => { e.stopPropagation(); onToggleRelated(); }}
            style={{
              background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)",
              color: "#EEE8FF", borderRadius: 20, padding: "6px 16px",
              display: "flex", alignItems: "center", gap: 6, fontSize: 13,
              backdropFilter: "blur(8px)",
            }}
          >
            {showRelated ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
            {showRelated ? "Hide" : "More"} Videos
          </button>
        </div>
      </div>

      {/* Related panel */}
      <RelatedPanel
        videos={relatedVideos} cat={cat}
        onSelect={onSelectVideo} visible={showRelated}
      />
    </div>
  );
}

// ─── MiniPlayer ───────────────────────────────────────────────────────────────
function MiniPlayer({ video, isPlaying, onTogglePlay, onRestore, onClose }) {
  return (
    <div style={{
      position: "fixed", bottom: 12, left: 10, right: 10, zIndex: 9990,
      background: "#14142A", borderRadius: 14,
      border: "1px solid rgba(255,255,255,0.1)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.7)",
      display: "flex", alignItems: "center", gap: 11, padding: "9px 12px",
      cursor: "pointer", animation: "slideUp 0.3s ease",
    }}
      onClick={onRestore}
    >
      <img src={video?.thumb} alt="" style={{ width: 68, height: 38, objectFit: "cover",
        borderRadius: 7, flexShrink: 0, background: "#1a1a2e" }} />
      <div style={{ flex: 1, overflow: "hidden" }}>
        <p style={{ fontSize: 12, fontWeight: 500, color: "#D8D2F0",
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {video?.title}
        </p>
        <p style={{ fontSize: 10, color: "#5A5870", marginTop: 2 }}>Tap to restore</p>
      </div>
      <button onClick={e => { e.stopPropagation(); onTogglePlay(); }} style={{
        background: "rgba(255,255,255,0.08)", borderRadius: "50%", width: 34, height: 34,
        display: "flex", alignItems: "center", justifyContent: "center", color: "#EEE8FF",
      }}>
        {isPlaying ? <Pause size={16} fill="#EEE8FF" /> : <Play size={16} fill="#EEE8FF" />}
      </button>
      <button onClick={e => { e.stopPropagation(); onClose(); }} style={{
        background: "none", color: "#5A5870", width: 28, height: 28,
        display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%",
      }}>
        <X size={16} />
      </button>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [mode, setMode] = useState("closed"); // 'closed' | 'full' | 'mini'
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showRelated, setShowRelated] = useState(false);
  const [ytApiReady, setYtApiReady] = useState(false);

  const ytPlayer = useRef(null);
  const playerDivRef = useRef(null);
  const playerContainerRef = useRef(null);
  const progressTimer = useRef(null);
  const drag = useRef({ on: false, startY: 0, lastY: 0 });
  const playerInitialized = useRef(false);

  // Load YouTube IFrame API
  useEffect(() => {
    if (window.YT?.Player) { setYtApiReady(true); return; }
    window.onYouTubeIframeAPIReady = () => setYtApiReady(true);
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => console.warn("YT API failed to load");
    document.head.appendChild(s);
    return () => { /* cleanup */ };
  }, []);

  // Initialize player once API is ready
  useEffect(() => {
    if (!ytApiReady || playerInitialized.current || !playerDivRef.current) return;
    playerInitialized.current = true;
    try {
      ytPlayer.current = new window.YT.Player(playerDivRef.current, {
        width: "100%", height: "100%",
        playerVars: { autoplay: 1, controls: 0, modestbranding: 1, rel: 0, playsinline: 1, fs: 0 },
        events: {
          onStateChange: ({ data, target }) => {
            const playing = data === window.YT?.PlayerState?.PLAYING;
            setIsPlaying(playing);
            if (playing) {
              try { setDuration(target.getDuration() || 0); } catch (e) {}
            }
            // Ended
            if (data === window.YT?.PlayerState?.ENDED) {
              setIsPlaying(false);
            }
          },
          onError: (e) => console.warn("YT Player error:", e.data),
        },
      });
    } catch (err) {
      console.warn("YT Player init failed:", err);
    }
  }, [ytApiReady]);

  // Load video on selection
  useEffect(() => {
    if (!activeVideo || !ytPlayer.current) return;
    const p = ytPlayer.current;
    if (typeof p.loadVideoById === "function") {
      try { p.loadVideoById(getVideoId(activeVideo.slug)); } catch (e) {}
    }
  }, [activeVideo]);

  // Poll progress
  useEffect(() => {
    clearInterval(progressTimer.current);
    if (mode === "closed") return;
    progressTimer.current = setInterval(() => {
      const p = ytPlayer.current;
      if (!p || typeof p.getCurrentTime !== "function") return;
      try {
        const ct = p.getCurrentTime() || 0;
        const d = p.getDuration() || 0;
        setCurrentTime(ct);
        if (d > 0) setDuration(d);
      } catch (e) {}
    }, 400);
    return () => clearInterval(progressTimer.current);
  }, [mode]);

  const openVideo = useCallback((video) => {
    setActiveVideo(video);
    setMode("full");
    setShowRelated(false);
    setCurrentTime(0);
  }, []);

  const togglePlay = useCallback(() => {
    const p = ytPlayer.current;
    if (!p) return;
    try {
      if (isPlaying) p.pauseVideo(); else p.playVideo();
    } catch (e) {}
  }, [isPlaying]);

  const skip = useCallback((sec) => {
    const p = ytPlayer.current;
    if (!p || typeof p.getCurrentTime !== "function") return;
    try { p.seekTo(Math.max(0, p.getCurrentTime() + sec), true); } catch (e) {}
  }, []);

  const seekTo = useCallback((ratio) => {
    const p = ytPlayer.current;
    if (!p || !duration) return;
    try { p.seekTo(Math.max(0, Math.min(ratio, 1)) * duration, true); } catch (e) {}
  }, [duration]);

  const closePlayer = useCallback(() => {
    try { ytPlayer.current?.stopVideo(); } catch (e) {}
    setMode("closed");
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  // Drag to minimize
  const onDragStart = useCallback((e) => {
    if (mode !== "full") return;
    const y = e.touches?.[0]?.clientY ?? e.clientY;
    drag.current = { on: true, startY: y, lastY: y };
    if (playerContainerRef.current) playerContainerRef.current.style.transition = "none";
  }, [mode]);

  const onDragMove = useCallback((e) => {
    if (!drag.current.on) return;
    const y = e.touches?.[0]?.clientY ?? e.clientY;
    drag.current.lastY = y;
    const delta = Math.max(0, y - drag.current.startY);
    if (playerContainerRef.current) {
      playerContainerRef.current.style.transform = `translateY(${Math.min(delta, 260)}px)`;
    }
  }, []);

  const onDragEnd = useCallback(() => {
    if (!drag.current.on) return;
    drag.current.on = false;
    const delta = drag.current.lastY - drag.current.startY;
    if (playerContainerRef.current) {
      playerContainerRef.current.style.transition = "all 0.38s cubic-bezier(0.4,0,0.2,1)";
      playerContainerRef.current.style.transform = "";
    }
    if (delta > 110) {
      setMode("mini");
      setShowRelated(false);
    }
  }, []);

  const cat = activeVideo ? getCat(activeVideo) : null;
  const relatedVideos = cat ? cat.contents.filter((v) => v.slug !== activeVideo?.slug) : [];

  // Compute container styles
  const containerStyle = (() => {
    const base = {
      position: "fixed", zIndex: 9000,
      transition: "all 0.38s cubic-bezier(0.4,0,0.2,1)",
      background: "#000", overflow: "hidden",
    };
    if (mode === "full") return { ...base, inset: 0, borderRadius: 0 };
    if (mode === "mini") return { ...base, right: 10, bottom: 64, width: 200, height: 113,
      borderRadius: 10, boxShadow: "0 8px 28px rgba(0,0,0,0.7)" };
    return { ...base, right: 0, bottom: 0, width: 1, height: 1, opacity: 0, pointerEvents: "none" };
  })();

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* Home */}
      <HomeScreen onSelect={openVideo} miniActive={mode === "mini"} />

      {/* YouTube container – always in DOM */}
      <div ref={playerContainerRef} style={containerStyle}>
        <div ref={playerDivRef} style={{ width: "100%", height: "100%" }} />
        {/* Overlay sits inside the container */}
        {mode === "full" && (
          <PlayerOverlay
            video={activeVideo} isPlaying={isPlaying}
            currentTime={currentTime} duration={duration}
            showRelated={showRelated} relatedVideos={relatedVideos} cat={cat}
            apiReady={ytApiReady}
            onTogglePlay={togglePlay} onSkip={skip} onSeek={seekTo}
            onClose={closePlayer}
            onMinimize={() => { setMode("mini"); setShowRelated(false); }}
            onToggleRelated={() => setShowRelated((s) => !s)}
            onSelectVideo={openVideo}
            onDragStart={onDragStart} onDragMove={onDragMove} onDragEnd={onDragEnd}
          />
        )}
      </div>

      {/* Mini player bar */}
      {mode === "mini" && (
        <MiniPlayer
          video={activeVideo} isPlaying={isPlaying}
          onTogglePlay={togglePlay}
          onRestore={() => setMode("full")}
          onClose={closePlayer}
        />
      )}
    </>
  );
}
