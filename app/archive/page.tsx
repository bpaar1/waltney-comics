import type { Metadata } from "next";
import Link from "next/link";
import { PaperShell } from "@/components/PaperShell";
import { StoryIllustration } from "@/components/illustrations";
import { Ornament } from "@/components/Ornament";
import { STORIES, type Story } from "@/content/stories";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Archive",
  description: "All comics published by Waltney Comics, by edition.",
};

export default function ArchivePage() {
  return (
    <PaperShell>
      <section style={{ marginTop: 24 }}>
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
          The Archive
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
          A complete register of every strip, serial, and unscheduled marvel
          set into type by these editors.
        </p>

        <div
          className="text-center"
          style={{
            margin: "0 0 28px",
            color: "var(--ink)",
          }}
        >
          <Ornament variant="large" />
        </div>

        <div
          className="grid"
          style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: 28 }}
        >
          {STORIES.map((s) => (
            <ArchiveCard key={s.slug} story={s} />
          ))}
        </div>
      </section>
    </PaperShell>
  );
}

function ArchiveCard({ story }: { story: Story }) {
  const isPublished = story.status === "published";
  return (
    <article
      style={{
        borderTop: "1px solid var(--ink)",
        paddingTop: 16,
      }}
    >
      <Link
        href={`/comics/${story.slug}`}
        style={{ color: "var(--ink)", textDecoration: "none" }}
      >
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
        </div>
        <p
          className="text-center"
          style={{
            fontFamily: "var(--font-smallcaps)",
            fontSize: 11,
            letterSpacing: ".32em",
            margin: "0 0 6px",
          }}
        >
          {story.edition}
        </p>
        <h3
          className="text-center"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 24,
            lineHeight: 1.1,
            margin: "0 0 6px",
            textTransform: "uppercase",
          }}
        >
          {story.title}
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
        <p
          className="text-center"
          style={{
            fontFamily: "var(--font-smallcaps)",
            fontSize: 11,
            letterSpacing: ".34em",
            margin: 0,
            color: isPublished ? "var(--ink)" : "var(--sepia)",
          }}
        >
          {isPublished
            ? `Read · ${story.pageCount} pages →`
            : "Coming Soon"}
        </p>
      </Link>
    </article>
  );
}
