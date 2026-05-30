"use client";

import { useState, useRef, useEffect } from "react";

interface ChatStep {
  text: string;
  options: ChatOption[];
}

interface ChatOption {
  label: string;
  next?: string;
  action?: string;
  spotify?: string;
  sp?: boolean;
}

const CHAT_TREE: Record<string, ChatStep> = {
  start: {
    text: "Hola, soy Coco. Esto es una guía rápida de Álvaro Díaz y sus álbumes. ¿Qué quieres explorar primero?",
    options: [
      { label: "Biografía", next: "bio" },
      { label: "Discografía", next: "discs" },
      { label: "Álbumes clave", next: "albums" },
      { label: "Redes sociales", next: "social" },
    ],
  },
  bio: {
    text: "En esta página verás su bio y su identidad artística: Hato Rey, LV CIUDVD, su sonido oscuro y el puente entre barrio y cine. ¿Quieres ir directo a la sección de biografía?",
    options: [
      { label: "Ir a la biografía", action: "#bioSection" },
      { label: "Volver al inicio", next: "start" },
    ],
  },
  discs: {
    text: "La sección de discografía presenta varios proyectos desde 'Hato Rey' hasta 'OMAKASE'. También puedes abrir el tracklist de un álbum o visitar Spotify.",
    options: [
      { label: "Ir a discografía", action: "#albumsGrid" },
      { label: "Álbumes clave", next: "albums" },
      { label: "Volver al inicio", next: "start" },
    ],
  },
  albums: {
    text: "Estos son los álbumes destacados en la página:",
    options: [
      { label: "Hato Rey (2015)", next: "hatorey" },
      { label: "Felicilandia (2021)", next: "felicilandia" },
      { label: "SAYONARA (2024)", next: "sayonara" },
      { label: "OMAKASE (2026)", next: "omakase" },
      { label: "Volver al inicio", next: "start" },
    ],
  },
  hatorey: {
    text: "Hato Rey es su debut crudo y urbano: trap, soul y bomba puertorriqueña. En la página se muestra como el origen del universo Álvaro Díaz.",
    options: [
      { label: "Escuchar en Spotify", spotify: "6gvkUEbCnJjaT6AKFaAPfb", sp: true },
      { label: "Ver discografía", next: "discs" },
      { label: "Volver al inicio", next: "start" },
    ],
  },
  felicilandia: {
    text: "Felicilandia es el álbum más eufórico y experimental: hay reggaetón alternativo, collabs con Rauw Alejandro y Feid, y una atmósfera de parque temático.",
    options: [
      { label: "Escuchar en Spotify", spotify: "7jg09IJJXi1eigVLZja2hN", sp: true },
      { label: "Ver discografía", next: "discs" },
      { label: "Volver al inicio", next: "start" },
    ],
  },
  sayonara: {
    text: "SAYONARA es el álbum de ruptura. Tiene 20 canciones y cuenta una historia emocional intensa con colaboraciones potentes.",
    options: [
      { label: "Escuchar en Spotify", spotify: "7kfPf285KnlWUTbqaB1jnI", sp: true },
      { label: "Ver discografía", next: "discs" },
      { label: "Volver al inicio", next: "start" },
    ],
  },
  omakase: {
    text: "OMAKASE es el álbum más reciente y conceptual de la página. 16 temas como un menú dividido en partes, muy personal y sofisticado.",
    options: [
      { label: "Escuchar en Spotify", spotify: "79TuXcubVSnQDvvvzEbIY2", sp: true },
      { label: "Ver discografía", next: "discs" },
      { label: "Volver al inicio", next: "start" },
    ],
  },
  social: {
    text: "Puedes visitar las mismas redes oficiales que aparecen en la página para seguir a Álvaro Díaz:",
    options: [
      { label: "Spotify", action: "https://open.spotify.com/artist/5J7rXWjtn5HzUkJ4Jet8Fr", sp: true },
      { label: "Instagram", action: "https://www.instagram.com/alvaritodiaz/" },
      { label: "YouTube", action: "https://www.youtube.com/@AlvaroDiaz" },
      { label: "Volver al inicio", next: "start" },
    ],
  },
};

interface Message {
  id: number;
  html: string;
  sender: "bot" | "user";
}

interface SpotifyEmbed {
  id: number;
  albumId: string;
}

export default function CocoChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [embeds, setEmbeds] = useState<SpotifyEmbed[]>([]);
  const [currentOptions, setCurrentOptions] = useState<ChatOption[]>([]);
  const [msgId, setMsgId] = useState(0);
  const messagesRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);

  const nextId = () => {
    setMsgId((prev) => prev + 1);
    return msgId + 1;
  };

  const addMessage = (html: string, sender: "bot" | "user") => {
    const id = nextId();
    setMessages((prev) => [...prev, { id, html, sender }]);
  };

  const addSpotifyEmbed = (albumId: string) => {
    const id = nextId();
    setEmbeds((prev) => [...prev, { id, albumId }]);
  };

  const scrollToAnchor = (anchor: string) => {
    const target = document.querySelector(anchor);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const loadStep = (stepId: string) => {
    const step = CHAT_TREE[stepId];
    if (!step) return;

    addMessage(step.text, "bot");
    setCurrentOptions(step.options);
  };

  const handleOption = (opt: ChatOption) => {
    addMessage(opt.label, "user");

    if (opt.spotify) {
      addSpotifyEmbed(opt.spotify);
    } else if (opt.action) {
      if (opt.action.startsWith("#")) {
        scrollToAnchor(opt.action);
        setTimeout(() => addMessage("Te llevo ahí en un instante.", "bot"), 300);
      } else {
        window.open(opt.action, "_blank");
        setTimeout(() => addMessage("¡Ahí te llevo!", "bot"), 400);
      }
    } else if (opt.next) {
      loadStep(opt.next);
    }
  };

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, embeds]);

  const handleToggle = () => {
    const willOpen = !isOpen;
    setIsOpen(willOpen);
    if (willOpen && !initializedRef.current) {
      initializedRef.current = true;
      const step = CHAT_TREE["start"];
      if (step) {
        const id = 1;
        setMsgId(1);
        setMessages([{ id, html: step.text, sender: "bot" }]);
        setCurrentOptions(step.options);
      }
    }
  };

  return (
    <div id="coco-widget">
      <div
        id="coco-window"
        className={isOpen ? "active" : ""}
        role="dialog"
        aria-modal="true"
        aria-label="Chat con Coco"
      >
        <div className="coco-header">
          <div className="coco-avatar">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="white">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
            </svg>
          </div>
          <div className="coco-header-info">
            <div className="coco-name">
              Asistente <span>Coco</span>
            </div>
            <div className="coco-status">
              <div className="coco-dot" />
              En línea
            </div>
          </div>
          <button
            id="coco-close-btn"
            aria-label="Cerrar chat"
            onClick={handleToggle}
          >
            &times;
          </button>
        </div>

        <div className="coco-messages" ref={messagesRef}>
          {messages.map((msg) =>
            msg.sender === "bot" ? (
              <div
                key={msg.id}
                className="coco-msg bot"
                dangerouslySetInnerHTML={{ __html: msg.html }}
              />
            ) : (
              <div key={msg.id} className="coco-msg user">
                {msg.html}
              </div>
            )
          )}
          {embeds.map((embed) => (
            <div key={`embed-${embed.id}`} className="coco-spotify-embed">
              <iframe
                src={`https://open.spotify.com/embed/album/${embed.albumId}?utm_source=generator&theme=0`}
                width="100%"
                height="152"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="Spotify embed"
              />
            </div>
          ))}
        </div>

        <div className="coco-options">
          {currentOptions.map((opt, i) => (
            <button
              key={i}
              type="button"
              className={`coco-btn${opt.sp ? " sp" : ""}`}
              onClick={() => handleOption(opt)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div
        id="coco-toggle"
        role="button"
        aria-label="Abrir chat de Coco"
        tabIndex={0}
        onClick={handleToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") handleToggle();
        }}
        style={isOpen ? { display: "none" } : undefined}
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
        </svg>
      </div>
    </div>
  );
}
