import type { Metadata } from "next";
import { PaperShell } from "@/components/PaperShell";
import { Ornament } from "@/components/Ornament";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About the Editors",
  description: "About Waltney Comics and the editorial concern behind it.",
};

export default function AboutPage() {
  return (
    <PaperShell>
      <section
        className="mx-auto"
        style={{ maxWidth: 760, marginTop: 24 }}
      >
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
          About the Editors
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
          A small editorial concern with no patience for the ordinary.
        </p>

        <div className="text-center" style={{ margin: "0 0 28px", color: "var(--ink)" }}>
          <Ornament variant="large" />
        </div>

        <div
          className="body-cols"
          style={{ columnCount: 2 as unknown as undefined, columnGap: 28, columnRule: "1px solid var(--ink)" }}
        >
          <p>
            Waltney Comics is the printed concern of two men, working in a small
            room above a stationer's. Mr. Doug Hammersley does the writing,
            in pencil, on the back of envelopes, and occasionally directly upon
            the wallpaper. Mr. Ben Paar does the drawing, in ink, on better
            paper than that.
          </p>
          <p>
            Together they publish a weekly broadsheet of comic-strip fiction
            in the Sunday newspaper tradition — full-page layouts, panel
            grids, a cast of recurring eccentrics, and the occasional very
            long footnote. The stories are set in the city of Shefflington,
            which does not exist, and concern the modest scientific and social
            calamities that befall its citizens.
          </p>
          <p>
            We publish irregularly but stubbornly. New strips appear when
            ready. Subscribers receive every edition by post. Letters are read.
            Submissions are considered, with modest expectations. The terrier
            requires a separate correspondence channel and we are working on
            one.
          </p>
          <p>
            The editorial offices are at No. 11 Argyle Street, Waltney-on-the-Thames.
            Visitors are welcome by appointment, Tuesdays after three o'clock.
            Please bring biscuits.
          </p>
        </div>

        <div className="text-center" style={{ margin: "32px 0 12px", color: "var(--ink)" }}>
          <Ornament variant="small" />
        </div>

        <p
          className="text-center"
          style={{
            fontFamily: "var(--font-script)",
            fontSize: 36,
            color: "var(--ink)",
            margin: 0,
          }}
        >
          — Doug &amp; Ben
        </p>
        <p
          className="text-center"
          style={{
            fontFamily: "var(--font-smallcaps)",
            fontSize: 11,
            letterSpacing: ".34em",
            margin: "8px 0 0",
            color: "var(--ink)",
          }}
        >
          The Editors and Proprietors
        </p>
      </section>
    </PaperShell>
  );
}
