import Link from "next/link";
import type { Story } from "@/content/stories";
import { periodicalDate } from "@/lib/date";

export function ReaderHeader({ story }: { story: Story }) {
  return (
    <>
      <header className="paper-bg-slim" style={{ padding: "18px 44px 14px" }}>
        <div
          className="grid items-center"
          style={{ gridTemplateColumns: "auto 1fr auto", gap: 32, position: "relative", zIndex: 1 }}
        >
          <Link
            href="/"
            className="whitespace-nowrap"
            style={{
              fontFamily: "var(--font-masthead), var(--font-masthead-fallback), serif",
              fontSize: 42,
              lineHeight: 1,
              letterSpacing: ".005em",
              color: "var(--ink)",
              textDecoration: "none",
            }}
          >
            Waltney Comics
          </Link>
          <div
            className="text-center"
            style={{
              fontFamily: "var(--font-smallcaps)",
              fontSize: 13,
              letterSpacing: ".28em",
              color: "var(--ink)",
            }}
          >
            <Link href="/archive" style={{ color: "var(--ink)", textDecoration: "none" }}>
              Comics
            </Link>
            <span
              style={{
                margin: "0 .55em",
                fontFamily: "var(--font-ornament)",
                fontSize: 14,
                letterSpacing: 0,
              }}
            >
              ›
            </span>
            <span
              style={{
                fontFamily: "var(--font-italic)",
                fontStyle: "italic",
                fontSize: 14,
                letterSpacing: ".04em",
                textTransform: "none",
              }}
            >
              {story.title}
            </span>
          </div>
          <div
            className="text-right"
            style={{
              fontFamily: "var(--font-smallcaps)",
              fontSize: 11,
              letterSpacing: ".22em",
              color: "var(--ink)",
              lineHeight: 1.5,
            }}
          >
            {story.edition}
            <em
              className="block"
              style={{
                fontFamily: "var(--font-italic)",
                fontStyle: "italic",
                textTransform: "none",
                letterSpacing: ".04em",
                fontSize: 11,
              }}
            >
              {periodicalDate()}
            </em>
          </div>
        </div>
      </header>
      <hr style={{ border: 0, borderTop: "1px solid var(--ink)", margin: 0, background: "var(--paper)" }} />
      <div
        style={{
          height: 3,
          background: "var(--paper)",
          borderTop: "1px solid var(--ink)",
          borderBottom: "1px solid var(--ink)",
        }}
      />
    </>
  );
}
