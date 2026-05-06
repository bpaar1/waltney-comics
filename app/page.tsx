import Link from "next/link";
import { Masthead } from "@/components/Masthead";
import { Ornament, OrnamentRule } from "@/components/Ornament";
import {
  StoryIllustration,
} from "@/components/illustrations";
import {
  getFeatureStory,
  getSidebarStories,
  getThreeUpStories,
  type Story,
} from "@/content/stories";

export const dynamic = "force-dynamic"; // ensure the date renders fresh on every request

export default function HomePage() {
  const feature = getFeatureStory();
  const sidebar = getSidebarStories();
  const threeUp = getThreeUpStories();

  return (
    <main className="min-h-screen" style={{ paddingBottom: 64, paddingTop: 32 }}>
      <article className="paper-bg" style={{ width: 1280, margin: "0 auto", padding: "36px 44px 56px" }}>
        <div className="paper-bg-content">
          <Masthead />

          {/* LEAD ROW */}
          <div
            className="grid"
            style={{ gridTemplateColumns: "1fr 1px 0.55fr", marginTop: 18 }}
          >
            <FeatureArticle story={feature} />
            <div className="col-rule-v" />
            <Sidebar stories={sidebar} />
          </div>

          {/* Section divider */}
          <SectionDivider />

          {/* THREE-UP CARDS */}
          <div
            className="grid"
            style={{ gridTemplateColumns: "1fr 1px 1fr 1px 1fr", marginTop: 6 }}
          >
            <StoryCard story={threeUp[0]} numberLabel="Number Three" />
            <div className="col-rule-v" />
            <StoryCard story={threeUp[1]} numberLabel="Number Four" />
            <div className="col-rule-v" />
            <StoryCard story={threeUp[2]} numberLabel="Number Five" />
          </div>

          <MarqueeStrip />
          <AlmanacAndNotices />
          <FrontPageFooter />
        </div>
      </article>
    </main>
  );
}

function FeatureArticle({ story }: { story: Story }) {
  return (
    <article style={{ padding: "0 22px 0 4px" }}>
      <div
        className="text-center"
        style={{
          fontFamily: "var(--font-smallcaps)",
          fontSize: 11,
          letterSpacing: ".32em",
          borderTop: "1px solid var(--ink)",
          borderBottom: "1px solid var(--ink)",
          padding: "5px 0",
          margin: "0 0 14px",
        }}
      >
        ❦ {story.kicker} ❦
      </div>

      <div
        className="relative overflow-hidden border border-ink"
        style={{
          width: "100%",
          aspectRatio: "16 / 10",
          background: "var(--paper-2)",
        }}
      >
        <div className="feature-panel-bg" />
        <div className="scene-frame" />
        <StoryIllustration slug={story.slug} />
        <div
          className="absolute left-0 right-0 bottom-0 text-center"
          style={{
            background: "rgba(240,230,211,.92)",
            borderTop: "1px solid var(--ink)",
            padding: "6px 10px",
            fontFamily: "var(--font-italic)",
            fontStyle: "italic",
            fontSize: 12,
            letterSpacing: ".02em",
          }}
        >
          {story.panelCaption}
        </div>
      </div>

      <p
        className="text-center"
        style={{
          fontFamily: "var(--font-smallcaps)",
          fontSize: 11,
          letterSpacing: ".28em",
          margin: "8px 0 18px",
        }}
      >
        By{" "}
        <em
          style={{
            fontFamily: "var(--font-italic)",
            fontStyle: "italic",
            letterSpacing: ".04em",
            textTransform: "none",
          }}
        >
          {story.author}
        </em>{" "}
        · Special Correspondent &nbsp;·&nbsp; Illustrated by{" "}
        <em
          style={{
            fontFamily: "var(--font-italic)",
            fontStyle: "italic",
            letterSpacing: ".04em",
            textTransform: "none",
          }}
        >
          {story.illustrator}
        </em>
      </p>

      <h2
        className="text-center"
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 900,
          fontSize: 64,
          lineHeight: 0.98,
          letterSpacing: "-.005em",
          margin: "18px 0 8px",
          textTransform: "uppercase",
        }}
      >
        {story.title.split(" ").slice(0, 2).join(" ")}
        <br />
        {story.title.split(" ").slice(2).join(" ")}
      </h2>
      <p
        className="text-center"
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontWeight: 400,
          fontSize: 22,
          lineHeight: 1.25,
          margin: "0 0 14px",
        }}
      >
        {story.subtitle}
      </p>

      <div className="body-cols">
        {(story.body ?? []).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div
        className="text-center"
        style={{
          marginTop: 14,
          fontFamily: "var(--font-smallcaps)",
          fontSize: 12,
          letterSpacing: ".32em",
          borderTop: "1px solid var(--ink)",
          borderBottom: "1px solid var(--ink)",
          padding: "6px 0",
        }}
      >
        <Link
          href={`/comics/${story.slug}`}
          className="hover:text-sepia"
          style={{ color: "var(--ink)", textDecoration: "none" }}
        >
          Read the Full Story &nbsp;→
        </Link>
      </div>
    </article>
  );
}

function Sidebar({ stories }: { stories: Story[] }) {
  return (
    <aside style={{ padding: "0 4px 0 22px" }}>
      <div
        className="text-center"
        style={{
          fontFamily: "var(--font-smallcaps)",
          fontSize: 11,
          letterSpacing: ".32em",
          borderTop: "1px solid var(--ink)",
          borderBottom: "1px solid var(--ink)",
          padding: "5px 0",
          margin: "0 0 14px",
        }}
      >
        ❦ Also This Week ❦
      </div>

      {stories.map((story, i) => (
        <article
          key={story.slug}
          style={{
            marginBottom: 18,
            ...(i > 0
              ? { borderTop: "1px solid var(--ink)", paddingTop: 14 }
              : {}),
          }}
        >
          <SidebarThumb story={story} />
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 24,
              lineHeight: 1.05,
              margin: "6px 0 6px",
              textTransform: "uppercase",
              letterSpacing: "-.005em",
            }}
          >
            {story.title}
          </h3>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: 14,
              margin: "0 0 8px",
              lineHeight: 1.3,
            }}
          >
            {story.subtitle}
          </p>
          <p className="teaser-with-cap" style={{ margin: "0 0 8px" }}>
            {story.teaser}
          </p>
          <Link
            href={`/comics/${story.slug}`}
            style={{
              fontFamily: "var(--font-smallcaps)",
              fontSize: 11,
              letterSpacing: ".28em",
              color: "var(--ink)",
              textDecoration: "none",
              borderBottom: "1px solid var(--ink)",
              paddingBottom: 1,
              display: "inline-block",
            }}
          >
            Read &nbsp;→
          </Link>
        </article>
      ))}

      <AboutBox />
    </aside>
  );
}

function SidebarThumb({ story }: { story: Story }) {
  return (
    <div
      className="relative overflow-hidden border border-ink"
      style={{
        width: "100%",
        aspectRatio: "4 / 3",
        background: "var(--paper-2)",
        marginBottom: 10,
      }}
    >
      <div className="scene-bg" />
      <div className="scene-frame" />
      <StoryIllustration slug={story.slug} />
      {story.panelCaption && (
        <div
          className="absolute left-3 right-3 text-center"
          style={{
            bottom: 10,
            fontFamily: "var(--font-italic)",
            fontStyle: "italic",
            fontSize: 11,
            color: "rgba(28,18,8,.85)",
            zIndex: 2,
          }}
        >
          {story.panelCaption}
        </div>
      )}
    </div>
  );
}

function AboutBox() {
  return (
    <div
      className="relative"
      style={{
        border: "1px solid var(--ink)",
        padding: "14px 16px 16px",
        marginTop: 18,
        background:
          "linear-gradient(180deg, rgba(250,244,232,.5), rgba(250,244,232,.1))",
      }}
    >
      <span
        className="pointer-events-none absolute"
        style={{ inset: 3, border: "1px solid var(--ink)" }}
      />
      <h4
        className="text-center"
        style={{
          fontFamily: "var(--font-smallcaps)",
          fontSize: 13,
          letterSpacing: ".34em",
          margin: "0 0 10px",
          paddingBottom: 6,
          borderBottom: "1px solid var(--ink)",
        }}
      >
        About Waltney Comics
      </h4>
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: 12,
          lineHeight: 1.55,
          margin: 0,
          textAlign: "justify",
          hyphens: "auto",
        }}
      >
        Waltney Comics is an independent broadsheet of comic-strip fiction,
        printed weekly for the curious and the contrarian. We publish original
        serials, single-panel curiosities, and the occasional very long
        footnote — assembled by a small editorial concern with no patience for
        the ordinary.
      </p>
      <div
        className="text-right"
        style={{
          fontFamily: "var(--font-script)",
          fontSize: 24,
          marginTop: 8,
          color: "var(--ink)",
        }}
      >
        — The Editors
      </div>
    </div>
  );
}

function SectionDivider() {
  return (
    <div className="relative text-center" style={{ margin: "32px 0 22px" }}>
      <span
        className="absolute left-0 right-0"
        style={{ top: "50%", borderTop: "1px solid var(--ink)" }}
      />
      <span
        className="absolute left-0 right-0"
        style={{ top: "calc(50% + 4px)", borderTop: "1px solid var(--ink)" }}
      />
      <span
        className="relative inline-block"
        style={{ background: "var(--paper)", padding: "0 18px" }}
      >
        <Ornament variant="large" />
      </span>
    </div>
  );
}

function StoryCard({ story, numberLabel }: { story: Story; numberLabel: string }) {
  return (
    <article style={{ padding: "0 22px" }}>
      <div
        className="text-center"
        style={{
          fontFamily: "var(--font-smallcaps)",
          fontSize: 11,
          letterSpacing: ".34em",
          borderBottom: "1px solid var(--ink)",
          paddingBottom: 6,
          marginBottom: 14,
        }}
      >
        ❦ {numberLabel} ❦
      </div>
      <div
        className="relative overflow-hidden border border-ink"
        style={{
          width: "100%",
          aspectRatio: "5 / 4",
          background: "var(--paper-2)",
          marginBottom: 12,
        }}
      >
        <div className="scene-bg" />
        <div className="scene-frame" />
        <StoryIllustration slug={story.slug} />
        {story.panelCaption && (
          <div
            className="absolute left-3 right-3 text-center"
            style={{
              bottom: 10,
              fontFamily: "var(--font-italic)",
              fontStyle: "italic",
              fontSize: 11,
              color: "rgba(28,18,8,.85)",
              zIndex: 2,
            }}
          >
            {story.panelCaption}
          </div>
        )}
      </div>
      <h3
        className="text-center"
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 26,
          lineHeight: 1.05,
          margin: "6px 0 6px",
          textTransform: "uppercase",
        }}
      >
        {(() => {
          const words = story.title.split(" ");
          const mid = Math.ceil(words.length / 2);
          return (
            <>
              {words.slice(0, mid).join(" ")}
              <br />
              {words.slice(mid).join(" ")}
            </>
          );
        })()}
      </h3>
      <p
        className="text-center"
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: 14,
          margin: "0 0 10px",
        }}
      >
        {story.subtitle}
      </p>
      <p className="teaser-with-cap" style={{ margin: "0 0 10px" }}>
        {story.teaser}
      </p>
      <div
        className="text-center"
        style={{
          fontFamily: "var(--font-smallcaps)",
          fontSize: 11,
          letterSpacing: ".32em",
          borderTop: "1px solid var(--ink)",
          paddingTop: 8,
        }}
      >
        <Link
          href={`/comics/${story.slug}`}
          style={{ color: "var(--ink)", textDecoration: "none" }}
        >
          Read &nbsp;→
        </Link>
      </div>
    </article>
  );
}

function MarqueeStrip() {
  return (
    <div
      className="grid items-center relative"
      style={{
        gridTemplateColumns: "auto 1fr auto",
        gap: 18,
        marginTop: 28,
        padding: "10px 4px",
        borderTop: "3px solid var(--ink)",
        borderBottom: "1px solid var(--ink)",
      }}
    >
      <span
        className="absolute left-0 right-0"
        style={{ bottom: -4, borderTop: "1px solid var(--ink)" }}
      />
      <span
        style={{
          fontFamily: "var(--font-smallcaps)",
          fontSize: 13,
          letterSpacing: ".34em",
          paddingRight: 18,
          borderRight: "1px solid var(--ink)",
        }}
      >
        Inside This Issue
      </span>
      <div
        className="flex justify-around"
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: 14,
        }}
      >
        {[
          "The Wireless Almanac",
          "Letters to the Editor",
          "Aunt Velma's Counsel",
          "The Crossword Diabolique",
          "Saturday Funnies",
        ].map((label, i, arr) => (
          <span
            key={label}
            style={{
              padding: "0 14px",
              borderRight: i < arr.length - 1 ? "1px solid var(--ink)" : "0",
            }}
          >
            {label}
          </span>
        ))}
      </div>
      <span
        style={{
          fontFamily: "var(--font-smallcaps)",
          fontSize: 12,
          letterSpacing: ".3em",
          paddingLeft: 18,
          borderLeft: "1px solid var(--ink)",
        }}
      >
        All Departments &nbsp;→
      </span>
    </div>
  );
}

function AlmanacAndNotices() {
  return (
    <div
      className="grid"
      style={{ gridTemplateColumns: "1.4fr 1px 1fr", marginTop: 28 }}
    >
      <div style={{ padding: "0 22px 0 4px" }}>
        <h2
          className="text-center"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: 36,
            textTransform: "uppercase",
            margin: "0 0 6px",
            lineHeight: 1,
          }}
        >
          The Almanac
        </h2>
        <p
          className="text-center"
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: 14,
            margin: "0 0 10px",
          }}
        >
          A weekly register of strips, serials, and unscheduled marvels.
        </p>
        <AlmanacTable />
      </div>

      <div className="col-rule-v" />

      <aside style={{ padding: "0 4px 0 22px" }}>
        <h2
          className="text-center"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: 36,
            textTransform: "uppercase",
            margin: "0 0 6px",
            lineHeight: 1,
          }}
        >
          Notices
        </h2>
        <p
          className="text-center"
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: 14,
            margin: "0 0 10px",
          }}
        >
          Subscriptions, dispatches, and small advertisements.
        </p>

        <Notice
          head="Subscribe by Post"
          sub="A year of Waltney delivered, weekly, in plain wrapper."
          body="One dollar & fifty cents per annum, postage included. Address all remittances to the Subscription Clerk, P.O. Box 14, Waltney-on-the-Thames."
          flourish
          first
        />
        <Notice
          head="Submit a Strip"
          sub="Original serials and single-panels considered."
          body="The editors will read manuscripts of fewer than 24 panels by appointment, Tuesdays after three o'clock. Please bring exactly two copies and modest expectations."
        />
        <Notice
          head="Letters Welcomed"
          sub="Especially those of a contrary disposition."
          body="Correspondence may be telegraphed, posted, or — in extremity — dropped through the mail-slot at No. 11, Argyle Street. The vicious will be printed first."
        />
      </aside>
    </div>
  );
}

function AlmanacTable() {
  const rows = [
    ["Monday next", "The Cogitatron, ch. ii", "W. P. Hargrove", "14"],
    ["Tuesday", "Quibble & Co.", "A. Tinsley-Booth", "6"],
    ["Wednesday", "Lamp-Lighter, pt. iii", "M. Ó Cathasaigh", "9"],
    ["Thursday", "Pennington's Tea", "Edith Whyte", "5"],
    ["Friday", "The Reordered Library", "H. R. Strood", "8"],
    ["Saturday", "Pier-End Angler", "J. Sallow (post.)", "7"],
    ["Sunday", "❦ Reader's Choice ❦", "As determined by post", "var."],
  ];
  return (
    <table
      className="w-full"
      style={{
        borderCollapse: "collapse",
        fontFamily: "var(--font-body)",
        fontSize: 12,
      }}
    >
      <thead>
        <tr>
          {["Day", "Title", "Author", "Pages"].map((h, i) => (
            <th
              key={h}
              style={{
                borderTop: "1px solid var(--ink)",
                padding: "6px 8px",
                textAlign: i === 3 ? "right" : "left",
                fontFamily: "var(--font-smallcaps)",
                fontWeight: 400,
                fontSize: 11,
                letterSpacing: ".24em",
                width: i === 0 ? "18%" : i === 3 ? "14%" : undefined,
              }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, ri) => (
          <tr key={ri}>
            <td style={cellStyle(false, ri === rows.length - 1)}>{r[0]}</td>
            <td
              style={{
                ...cellStyle(false, ri === rows.length - 1),
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                textTransform: "uppercase",
                fontSize: 13,
              }}
            >
              {r[1]}
            </td>
            <td style={{ ...cellStyle(false, ri === rows.length - 1), fontStyle: "italic" }}>
              {r[2]}
            </td>
            <td style={cellStyle(true, ri === rows.length - 1)}>{r[3]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function cellStyle(numeric: boolean, last: boolean): React.CSSProperties {
  return {
    borderTop: "1px solid var(--ink)",
    borderBottom: last ? "1px solid var(--ink)" : undefined,
    padding: "6px 8px",
    verticalAlign: "top",
    textAlign: numeric ? "right" : "left",
    fontVariantNumeric: numeric ? "oldstyle-nums" : undefined,
  };
}

function Notice({
  head,
  sub,
  body,
  flourish,
  first,
}: {
  head: string;
  sub: string;
  body: string;
  flourish?: boolean;
  first?: boolean;
}) {
  return (
    <div
      style={{
        borderTop: first ? undefined : "1px solid var(--ink)",
        paddingTop: first ? 0 : 8,
        marginTop: first ? 0 : 8,
      }}
    >
      <div
        className="text-center"
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 900,
          fontSize: 18,
          textTransform: "uppercase",
          letterSpacing: ".04em",
          margin: "0 0 4px",
        }}
      >
        {head}
      </div>
      <div
        className="text-center"
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: 13,
          margin: "0 0 6px",
        }}
      >
        {sub}
      </div>
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: 12,
          lineHeight: 1.5,
          margin: "0 0 8px",
          textAlign: "justify",
          hyphens: "auto",
        }}
      >
        {body}
      </p>
      {flourish && (
        <div className="text-center" style={{ margin: "4px 0" }}>
          <Ornament variant="ad" />
        </div>
      )}
    </div>
  );
}

function FrontPageFooter() {
  return (
    <footer
      className="text-center relative"
      style={{
        marginTop: 36,
        paddingTop: 14,
        borderTop: "3px solid var(--ink)",
        fontFamily: "var(--font-smallcaps)",
        fontSize: 11,
        letterSpacing: ".28em",
        lineHeight: 1.8,
      }}
    >
      <span
        className="absolute left-0 right-0"
        style={{ top: 4, borderTop: "1px solid var(--ink)" }}
      />
      <div>
        Published Weekly &nbsp;·&nbsp; The Waltney Press, Argyle Street &nbsp;·&nbsp;
        Waltney-on-the-Thames
      </div>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: 13,
          letterSpacing: ".02em",
          textTransform: "none",
          marginTop: 10,
        }}
      >
        ❦ Set in Playfair, Baskerville, &amp; Fell types — Printed upon honest paper ❦
      </div>
      <div style={{ marginTop: 8 }}>
        <em
          style={{
            fontFamily: "var(--font-italic)",
            fontStyle: "italic",
            textTransform: "none",
            letterSpacing: ".04em",
            fontSize: 12,
          }}
        >
          Copyright
        </em>{" "}
        · 2026 · The Editors and Proprietors &nbsp;·&nbsp; All Rights Reserved Throughout
        the Empire &amp; Beyond
      </div>
    </footer>
  );
}
