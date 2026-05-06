import type { Metadata } from "next";
import { PaperShell } from "@/components/PaperShell";
import { Ornament } from "@/components/Ornament";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Correspondence",
  description: "How to reach the editors of Waltney Comics.",
};

export default function ContactPage() {
  return (
    <PaperShell>
      <section className="mx-auto" style={{ maxWidth: 700, marginTop: 24 }}>
        <h1
          className="text-center"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: 56,
            textTransform: "uppercase",
            margin: "0 0 6px",
            lineHeight: 1,
          }}
        >
          Correspondence
        </h1>
        <p
          className="text-center"
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: 18,
            margin: "0 0 22px",
          }}
        >
          The editors are reached by post, by telegraph, and (in extremity) by
          the mail-slot.
        </p>

        <div className="text-center" style={{ margin: "0 0 28px", color: "var(--ink)" }}>
          <Ornament variant="large" />
        </div>

        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 28 }}>
          <ContactBox
            head="By Post"
            sub="The traditional means."
            body={[
              "The Editors, c/o Waltney Comics",
              "No. 11 Argyle Street",
              "Waltney-on-the-Thames",
            ]}
          />
          <ContactBox
            head="By Wire"
            sub="For matters of urgency."
            body={[
              "Submissions, complaints, and dispatches of fewer than 24 panels",
              "are considered Tuesdays after three o'clock.",
              "Please bring exactly two copies and modest expectations.",
            ]}
          />
        </div>

        <div className="text-center" style={{ margin: "30px 0 12px", color: "var(--ink)" }}>
          <Ornament variant="small" />
        </div>

        <p
          className="text-center"
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: 16,
            color: "var(--ink)",
          }}
        >
          The vicious are printed first. The fond are read with care.
        </p>
      </section>
    </PaperShell>
  );
}

function ContactBox({
  head,
  sub,
  body,
}: {
  head: string;
  sub: string;
  body: string[];
}) {
  return (
    <div
      className="relative"
      style={{
        border: "1px solid var(--ink)",
        padding: "18px 20px",
        background:
          "linear-gradient(180deg, rgba(250,244,232,.5), rgba(250,244,232,.1))",
      }}
    >
      <span
        className="pointer-events-none absolute"
        style={{ inset: 3, border: "1px solid var(--ink)" }}
      />
      <h2
        className="text-center"
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 900,
          fontSize: 24,
          textTransform: "uppercase",
          letterSpacing: ".04em",
          margin: "0 0 4px",
        }}
      >
        {head}
      </h2>
      <p
        className="text-center"
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: 13,
          margin: "0 0 12px",
        }}
      >
        {sub}
      </p>
      <div
        className="text-center"
        style={{
          fontFamily: "var(--font-body)",
          fontSize: 13,
          lineHeight: 1.6,
          color: "var(--ink)",
        }}
      >
        {body.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
    </div>
  );
}
