import Link from "next/link";
import { PaperShell } from "@/components/PaperShell";
import { Ornament } from "@/components/Ornament";

export default function NotFound() {
  return (
    <PaperShell>
      <section
        className="mx-auto text-center"
        style={{ maxWidth: 600, marginTop: 40 }}
      >
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: 96,
            textTransform: "uppercase",
            margin: "0 0 6px",
            lineHeight: 1,
          }}
        >
          404
        </h1>
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: 22,
            margin: "0 0 22px",
          }}
        >
          The page you have requested has, regrettably, gone missing in the
          post.
        </p>
        <div style={{ margin: "0 0 28px", color: "var(--ink)" }}>
          <Ornament variant="large" />
        </div>
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-smallcaps)",
            fontSize: 13,
            letterSpacing: ".32em",
            color: "var(--ink)",
            textDecoration: "none",
            borderTop: "1px solid var(--ink)",
            borderBottom: "1px solid var(--ink)",
            padding: "8px 18px",
            display: "inline-block",
          }}
        >
          ← Back to the Front Page
        </Link>
      </section>
    </PaperShell>
  );
}
