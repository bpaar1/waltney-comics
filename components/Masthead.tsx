import Link from "next/link";
import { Ornament } from "./Ornament";
import { periodicalDate, shortDate } from "@/lib/date";

export function Masthead() {
  const today = new Date();
  const long = periodicalDate(today);
  const short = shortDate(today);

  return (
    <>
      {/* Pre-masthead weather/edition line */}
      <div className="flex items-end justify-between py-1.5 px-0.5 pb-2.5">
        <div
          className="text-[12px] italic"
          style={{ fontFamily: "var(--font-italic)", letterSpacing: ".04em" }}
        >
          Fair and mild — afternoon showers anticipated by evening · 64°
        </div>
        <div
          className="text-[12px] italic"
          style={{ fontFamily: "var(--font-italic)", letterSpacing: ".04em" }}
        >
          Morning Edition · {short}
        </div>
      </div>
      <hr className="rule" />

      {/* MASTHEAD */}
      <div
        className="grid items-center pt-2 pb-0.5 relative"
        style={{ gridTemplateColumns: "160px 1fr 160px", gap: 18 }}
      >
        <InfoBox top="Three Cents" middle="3¢" bottom="per copy" />

        <div className="text-center">
          <h1
            className="m-0 text-ink"
            style={{
              fontFamily: "var(--font-masthead), var(--font-masthead-fallback), serif",
              fontWeight: 400,
              fontSize: 128,
              lineHeight: 0.92,
              letterSpacing: ".005em",
            }}
          >
            Waltney&nbsp;Comics
          </h1>
          <div
            className="text-ink"
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: 17,
              marginTop: 4,
              letterSpacing: ".02em",
            }}
          >
            ❦ weapons-grade quirk ❦
          </div>
        </div>

        <InfoBox top="Vol. I" middle="No. 1" bottom="Established 2026" />
      </div>

      {/* Ornamental divider */}
      <div className="mt-2">
        <div className="relative" style={{ height: 18 }}>
          <span
            className="absolute left-0 right-0"
            style={{ top: 6, borderTop: "1px solid var(--ink)" }}
          />
          <span
            className="absolute left-0 right-0"
            style={{ top: 11, borderTop: "1px solid var(--ink)" }}
          />
          <span
            className="absolute left-1/2 top-1/2"
            style={{
              transform: "translate(-50%, -50%)",
              background: "var(--paper)",
              padding: "0 14px",
              lineHeight: 1,
            }}
          >
            <Ornament variant="small" />
          </span>
        </div>
      </div>

      {/* Primary navigation */}
      <nav
        className="grid items-center"
        style={{
          gridTemplateColumns: "1fr 1fr auto 1fr 1fr",
          padding: "14px 8px 12px",
        }}
      >
        <NavLink href="/">Home</NavLink>
        <NavLink href="/archive">Comics</NavLink>
        <span
          className="whitespace-nowrap"
          style={{
            fontFamily: "var(--font-italic)",
            fontStyle: "italic",
            fontSize: 14,
            letterSpacing: ".06em",
            padding: "0 28px",
            color: "var(--ink)",
            opacity: 0.85,
            lineHeight: 1,
            textAlign: "center",
          }}
        >
          {long}
        </span>
        <NavLink href="/about">About</NavLink>
        <NavLink href="/contact">Contact</NavLink>
      </nav>

      <hr className="rule-thick" />
    </>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-center transition-colors hover:text-sepia"
      style={{
        fontFamily: "var(--font-smallcaps)",
        fontSize: 18,
        letterSpacing: ".34em",
        textDecoration: "none",
        color: "var(--ink)",
        padding: "4px 0",
        fontWeight: 600,
      }}
    >
      {children}
    </Link>
  );
}

function InfoBox({
  top,
  middle,
  bottom,
}: {
  top: string;
  middle: string;
  bottom: string;
}) {
  return (
    <aside
      className="relative text-center"
      style={{
        border: "1px solid var(--ink)",
        padding: "10px 12px",
        fontFamily: "var(--font-smallcaps)",
        fontSize: 11,
        letterSpacing: ".22em",
        lineHeight: 1.5,
      }}
    >
      <span
        className="pointer-events-none absolute"
        style={{
          inset: 3,
          border: "1px solid var(--ink)",
        }}
      />
      <div>{top}</div>
      <div style={{ borderTop: "1px solid var(--ink)", margin: "5px 0" }} />
      <span
        className="block"
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 900,
          fontSize: 22,
          letterSpacing: ".04em",
          margin: "2px 0 4px",
        }}
      >
        {middle}
      </span>
      <div style={{ borderTop: "1px solid var(--ink)", margin: "5px 0" }} />
      <span
        className="block"
        style={{
          fontFamily: "var(--font-italic)",
          fontStyle: "italic",
          fontSize: 11,
          letterSpacing: ".04em",
          textTransform: "none",
          marginTop: 2,
        }}
      >
        {bottom}
      </span>
    </aside>
  );
}
