"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ALBUMS, type Album } from "@/lib/albums-data";
import CocoChat from "@/components/coco-chat";

// SVG icons as components
function SpotifyIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  );
}

function AppleIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.048-2.31-2.13-3.07-.13-.075-.24-.15-.37-.22a8 8 0 00-.36-.19c-.9-.47-1.95-.72-3.15-.75-.16 0-.32.01-.49.01-.65.04-1.27.21-1.84.5-.12.06-.23.12-.34.19-.78.46-1.45 1.12-1.98 1.91-.08.12-.16.25-.24.38-.29.5-.51 1.04-.65 1.61-.11.44-.17.89-.18 1.36v.17c.01.71.14 1.38.37 2.01.05.13.1.26.16.39.39.89.96 1.67 1.68 2.29.09.08.18.15.27.22.55.43 1.17.77 1.84.99.13.04.26.08.39.12.7.18 1.44.24 2.19.17.78-.08 1.51-.3 2.17-.65.14-.08.28-.16.41-.25.86-.57 1.57-1.35 2.07-2.27.09-.17.17-.35.25-.53.35-.84.52-1.77.5-2.74z" />
    </svg>
  );
}

function YouTubeIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function InstagramIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function PlatformButtons({ album }: { album: Album }) {
  return (
    <div className="card-platform-links">
      <a
        href={album.spotify}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-platform sp"
        onClick={(e) => e.stopPropagation()}
      >
        <SpotifyIcon /> Spotify
      </a>
      <a
        href={album.apple}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-platform am"
        onClick={(e) => e.stopPropagation()}
      >
        <AppleIcon /> Apple
      </a>
      <a
        href={album.youtube}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-platform yt"
        onClick={(e) => e.stopPropagation()}
      >
        <YouTubeIcon /> YouTube
      </a>
    </div>
  );
}

export default function Home() {
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = useCallback((album: Album) => {
    setSelectedAlbum(album);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#080808", color: "#f0f0f0" }}>
      {/* HEADER */}
      <header className="site-header">
        <div className="header-inner">
          <div className="artist-name">Álvaro Díaz</div>
          <p className="artist-sub">
            Sonidos de barrio, cine y calle&nbsp;·&nbsp;<span>Hato Rey a OMAKASE</span>
          </p>
        </div>
      </header>

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-card">
          <div className="hero-copy">
            <div className="hero-tag">Nuevo capítulo</div>
            <h1 className="hero-title">
              El pulso oscuro de Hato Rey convertido en música.
            </h1>
            <p className="hero-text">
              No es solo una página de álbumes. Es una invitación a recorrer la
              atmósfera de Álvaro Díaz, donde cada proyecto es un paisaje sonoro
              que deja pistas y nunca cuenta toda la historia.
            </p>
            <div className="hero-actions">
              <a href="#bioSection" className="hero-btn">
                Descubrir al artista
              </a>
              <a href="#albumsGrid" className="hero-btn">
                Ir a la discografía
              </a>
            </div>
          </div>
          <div className="hero-scroll">Explora hacia abajo</div>
        </div>
      </section>

      {/* BIO */}
      <section className="bio-section" id="bioSection">
        <div className="bio-inner">
          <div className="bio-photo">
            <Image
              src="/images/alvaro_diaz.jpg"
              alt="Álvaro Díaz"
              fill
              style={{ objectFit: "cover", objectPosition: "top center" }}
              priority
            />
          </div>
          <div className="bio-content">
            <span className="bio-tag">San Juan, Puerto Rico · 1995</span>
            <div className="bio-name">Álvaro Díaz</div>
            <p className="bio-text">
              Nacido en el barrio <strong>Hato Rey</strong> de San Juan, Puerto
              Rico, Jorge Álvaro Díaz Rodríguez comenzó a escribir rimas desde
              niño, inspirado por <strong>Eminem</strong> y moldeado luego por{" "}
              <strong>Kanye West</strong> y <strong>Kid Cudi</strong>. Estudió
              Publicidad en la universidad y empezó a subir música a SoundCloud
              en 2012, construyendo una base de fans de forma completamente
              independiente.
              <br />
              <br />
              Lo que lo distingue del resto de la escena urbana es que{" "}
              <strong>nunca ha hecho trap convencional</strong> — su sonido es un
              hip-hop más oscuro y cinemático que cruza soul, funk, reggaetón
              experimental y referencias a la cultura pop global.{" "}
              <strong>Noisey lo llamó &quot;el mejor rapero de Puerto Rico&quot;</strong> y{" "}
              <strong>
                Complex lo describió como &quot;el líder de la revolución del rap
                latino&quot;
              </strong>
              .
              <br />
              <br />
              Catapultó su carrera desde México en 2016 junto a{" "}
              <strong>Homegrown Mafia</strong>, y desde entonces ha construido una
              discografía de proyectos conceptuales donde cada álbum es un
              universo propio. Dirige su propio colectivo creativo{" "}
              <strong>LV CIUDVD</strong> y su marca de ropa <strong>Lv Tiendv</strong>.
            </p>
            <div className="bio-stats">
              <div className="bio-stat">
                <div className="bio-stat-val">2012</div>
                <div className="bio-stat-label">Debut</div>
              </div>
              <div className="bio-stat">
                <div className="bio-stat-val">7</div>
                <div className="bio-stat-label">Proyectos</div>
              </div>
              <div className="bio-stat">
                <div className="bio-stat-val">9.6M</div>
                <div className="bio-stat-label">Oyentes/mes</div>
              </div>
              <div className="bio-stat">
                <div className="bio-stat-val">460M+</div>
                <div className="bio-stat-label">Streams</div>
              </div>
            </div>
            <div className="bio-tags">
              <span className="bio-pill">Hip-Hop</span>
              <span className="bio-pill">Reggaetón Alternativo</span>
              <span className="bio-pill">Urban Latino</span>
              <span className="bio-pill">LV CIUDVD</span>
              <span className="bio-pill">Puerto Rico</span>
            </div>
            <div className="bio-links">
              <a
                href="https://open.spotify.com/artist/5J7rXWjtn5HzUkJ4Jet8Fr"
                target="_blank"
                rel="noopener noreferrer"
                className="bio-link spotify"
              >
                <SpotifyIcon size={14} /> Spotify
              </a>
              <a
                href="https://music.apple.com/us/artist/%C3%A1lvaro-d%C3%ADaz/7044841"
                target="_blank"
                rel="noopener noreferrer"
                className="bio-link apple"
              >
                <AppleIcon size={14} /> Apple Music
              </a>
              <a
                href="https://www.youtube.com/@AlvaroDiaz"
                target="_blank"
                rel="noopener noreferrer"
                className="bio-link youtube"
              >
                <YouTubeIcon size={14} /> YouTube
              </a>
              <a
                href="https://www.instagram.com/alvaritodiaz/"
                target="_blank"
                rel="noopener noreferrer"
                className="bio-link instagram"
              >
                <InstagramIcon size={14} /> Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION LABEL */}
      <div className="section-label">
        <span className="section-label-text">Discografía</span>
        <div className="section-label-line" />
      </div>

      {/* ALBUMS GRID */}
      <div className="albums-grid" id="albumsGrid">
        {ALBUMS.map((album) => (
          <div
            key={album.id}
            className="album-card"
            onClick={() => openModal(album)}
          >
            <div className="cover-wrap">
              <Image
                src={album.cover}
                alt={album.title}
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 600px) 50vw, (max-width: 800px) 50vw, 33vw"
              />
              <div className="vinyl-shell">
                <div
                  className="vinyl-disc"
                  style={{ backgroundImage: `url(${album.cover})` }}
                >
                  <div className="vinyl-label" />
                </div>
              </div>
              <div className="cover-overlay">
                <span className="overlay-hint">Ver tracklist</span>
              </div>
              <div className="year-badge">{album.year}</div>
            </div>
            <div className="card-body">
              <div className="album-title">{album.title}</div>
              <div className="album-meta">
                <span>
                  <strong>{album.songs}</strong> canciones
                </span>
                <span>
                  <strong>{album.duration}</strong>
                </span>
              </div>
              <PlatformButtons album={album} />
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      <div
        className={`modal-overlay${isModalOpen ? " open" : ""}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="modal" id="modal">
          <button className="modal-close" onClick={closeModal}>
            ✕
          </button>
          {selectedAlbum && (
            <>
              <div className="modal-header">
                <div className="modal-cover">
                  <Image
                    src={selectedAlbum.cover}
                    alt={selectedAlbum.title}
                    width={180}
                    height={180}
                    style={{ objectFit: "cover", display: "block" }}
                  />
                </div>
                <div className="modal-info">
                  <div>
                    <div className="modal-year">{selectedAlbum.year}</div>
                    <div className="modal-title">{selectedAlbum.title}</div>
                    <div className="modal-desc">{selectedAlbum.desc}</div>
                  </div>
                  <div className="modal-footer">
                    <div className="modal-stats">
                      <span>
                        <strong>{selectedAlbum.songs}</strong> canciones
                      </span>
                      <span>
                        <strong>{selectedAlbum.duration}</strong>
                      </span>
                    </div>
                    <div className="modal-platform-links">
                      <a
                        href={selectedAlbum.spotify}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-platform sp"
                      >
                        <SpotifyIcon /> Spotify
                      </a>
                      <a
                        href={selectedAlbum.apple}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-platform am"
                      >
                        <AppleIcon /> Apple
                      </a>
                      <a
                        href={selectedAlbum.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-platform yt"
                      >
                        <YouTubeIcon /> YouTube
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="tracklist-section">
                <div className="tracklist-heading">Tracklist</div>
                <ul className="tracklist">
                  {selectedAlbum.tracks.map((track) => (
                    <li key={track.n} className="track">
                      <span className="track-num">
                        {track.n < 10 ? `0${track.n}` : track.n}
                      </span>
                      <span className="track-name">
                        {track.name}
                        {track.feat && (
                          <span className="track-feat">
                            feat. {track.feat}
                          </span>
                        )}
                        {track.label && (
                          <span
                            className="track-feat"
                            style={{ color: "var(--accent2)" }}
                          >
                            {track.label}
                          </span>
                        )}
                      </span>
                      <span className="track-dur">{track.dur}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="mt-auto">
        Fan Page · Álvaro Díaz · 2026 · Hecho con ♥
      </footer>

      {/* COCO CHAT */}
      <CocoChat />
    </div>
  );
}
