"use client";

import { useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Story } from "@/content/stories";
import { comicPagePath } from "@/content/stories";

interface ComicReaderProps {
  story: Story;
  currentPage: number;
}

const FRAME_W = 600;
const FRAME_H = 866;

export function ComicReader({ story, currentPage }: ComicReaderProps) {
  const router = useRouter();
  const isLast = currentPage >= story.pageCount;
  const isFirst = currentPage <= 1;

  const goPrev = useCallback(() => {
    if (isFirst) return;
    router.replace(`/comics/${story.slug}?p=${currentPage - 1}`, { scroll: true });
  }, [router, story.slug, currentPage, isFirst]);

  const goNext = useCallback(() => {
    if (isLast) {
      router.push(`/comics/${story.slug}/end`);
      return;
    }
    router.replace(`/comics/${story.slug}?p=${currentPage + 1}`, { scroll: true });
  }, [router, story.slug, currentPage, isLast]);

  const goFirst = useCallback(() => {
    router.replace(`/comics/${story.slug}?p=1`, { scroll: true });
  }, [router, story.slug]);

  const goEnd = useCallback(() => {
    router.push(`/comics/${story.slug}/end`);
  }, [router, story.slug]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLElement && e.target.matches("input, textarea")) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "Home") {
        e.preventDefault();
        goFirst();
      } else if (e.key === "End") {
        e.preventDefault();
        goEnd();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goPrev, goNext, goFirst, goEnd]);

  const onPageClick = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x < rect.width / 2) goPrev();
    else goNext();
  };

  return (
    <section
      className="dark-bg-noise reader-stage"
      style={{ minHeight: 980, padding: "48px 0 64px", position: "relative" }}
    >
      <div
        className="grid items-center mx-auto"
        style={{
          gridTemplateColumns: "1fr auto 1fr",
          gap: 24,
          maxWidth: 1200,
          padding: "0 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <PageNavButton
          side="left"
          disabled={isFirst}
          onClick={goPrev}
          label="Prev Page"
        />

        <FrameWrap>
          <article
            onClick={onPageClick}
            aria-label={`${story.title} — page ${currentPage}`}
            style={{
              width: FRAME_W,
              height: FRAME_H,
              background: "#fff",
              position: "relative",
              overflow: "hidden",
              display: "block",
              cursor: "pointer",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={currentPage}
              src={comicPagePath(story.slug, currentPage)}
              alt={`${story.title} — page ${currentPage}`}
              style={{
                position: "absolute",
                width: "111%",
                height: "111%",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                display: "block",
                background: "#fff",
              }}
            />
          </article>
        </FrameWrap>

        <PageNavButton
          side="right"
          onClick={goNext}
          label={isLast ? "Finis" : "Next Page"}
          isFinal={isLast}
        />
      </div>

      <ReaderMeta story={story} currentPage={currentPage} />
    </section>
  );
}

function FrameWrap({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative"
      style={{
        padding: 14,
        border: "1px solid var(--sepia)",
        boxShadow:
          "0 0 0 1px var(--dark-2), 0 0 0 4px var(--sepia), 0 0 0 5px var(--dark-2), 0 0 0 7px var(--sepia)",
        background: "var(--dark-2)",
      }}
    >
      <CornerOrnament position="tl" />
      <CornerOrnament position="tr" />
      <CornerOrnament position="bl" />
      <CornerOrnament position="br" />
      {children}
    </div>
  );
}

function CornerOrnament({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const transform =
    position === "tr"
      ? "scaleX(-1)"
      : position === "bl"
        ? "scaleY(-1)"
        : position === "br"
          ? "scale(-1, -1)"
          : undefined;
  const placement: React.CSSProperties = {
    position: "absolute",
    width: 34,
    height: 34,
    color: "var(--sepia)",
    pointerEvents: "none",
    ...(position === "tl" ? { top: -22, left: -22 } : {}),
    ...(position === "tr" ? { top: -22, right: -22 } : {}),
    ...(position === "bl" ? { bottom: -22, left: -22 } : {}),
    ...(position === "br" ? { bottom: -22, right: -22 } : {}),
    transform,
  };
  return (
    <svg viewBox="0 0 34 34" fill="none" style={placement} aria-hidden="true">
      <path
        d="M2 2 L 14 2 M2 2 L 2 14 M2 2 L 14 14"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="2" cy="2" r="1.5" fill="currentColor" />
      <path
        d="M6 6 Q 14 6 14 14 Q 20 14 24 8"
        stroke="currentColor"
        strokeWidth=".8"
        fill="none"
      />
    </svg>
  );
}

function PageNavButton({
  side,
  label,
  onClick,
  disabled,
  isFinal,
}: {
  side: "left" | "right";
  label: string;
  onClick: () => void;
  disabled?: boolean;
  isFinal?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="reader-pagenav transition-colors hover:text-paper disabled:opacity-0 disabled:invisible"
      style={{
        color: "var(--sepia-2)",
        fontFamily: "var(--font-smallcaps)",
        fontSize: 14,
        letterSpacing: ".34em",
        textAlign: "center",
        lineHeight: 1.6,
        padding: "18px 8px",
        background: "transparent",
        border: 0,
        cursor: disabled ? "default" : "pointer",
        justifySelf: side === "left" ? "end" : "start",
      }}
    >
      <span
        className="block"
        style={{
          fontFamily: "var(--font-ornament)",
          fontSize: 48,
          lineHeight: 0.9,
          letterSpacing: 0,
          marginBottom: 8,
        }}
      >
        {isFinal ? "❦" : side === "left" ? "‹" : "›"}
      </span>
      {label}
    </button>
  );
}

function ReaderMeta({ story, currentPage }: { story: Story; currentPage: number }) {
  return (
    <div
      className="reader-meta text-center"
      style={{ position: "relative", zIndex: 1, marginTop: 38, color: "var(--paper)" }}
    >
      <p
        style={{
          fontFamily: "var(--font-smallcaps)",
          fontSize: 13,
          letterSpacing: ".4em",
          margin: "0 0 8px",
        }}
      >
        ❦ Page {currentPage} of {story.pageCount} ❦
      </p>
      <div
        className="flex justify-center"
        style={{ gap: 8, margin: "6px 0 14px" }}
      >
        {Array.from({ length: story.pageCount }).map((_, i) => (
          <span
            key={i}
            style={{
              width: 7,
              height: 7,
              border: "1px solid var(--sepia-2)",
              background: i < currentPage ? "var(--sepia-2)" : "transparent",
              transform: "rotate(45deg)",
            }}
          />
        ))}
      </div>
      <p
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: 18,
          margin: 0,
          letterSpacing: ".01em",
        }}
      >
        {story.title}
      </p>
      <p
        style={{
          fontFamily: "var(--font-smallcaps)",
          fontSize: 10,
          letterSpacing: ".34em",
          color: "var(--sepia-2)",
          marginTop: 6,
        }}
      >
        By{" "}
        <em
          style={{
            fontFamily: "var(--font-italic)",
            fontStyle: "italic",
            textTransform: "none",
            letterSpacing: ".04em",
            color: "var(--paper)",
          }}
        >
          {story.author}
        </em>{" "}
        · Illustrated by{" "}
        <em
          style={{
            fontFamily: "var(--font-italic)",
            fontStyle: "italic",
            textTransform: "none",
            letterSpacing: ".04em",
            color: "var(--paper)",
          }}
        >
          {story.illustrator}
        </em>
      </p>
    </div>
  );
}
