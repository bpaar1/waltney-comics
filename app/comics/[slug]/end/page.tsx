import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getStory, STORIES, type Story } from "@/content/stories";
import { ReaderHeader } from "@/components/ReaderHeader";
import { ReaderFooter } from "@/components/ReaderFooter";
import { Ornament } from "@/components/Ornament";
import { StoryIllustration } from "@/components/illustrations";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return { title: "Story Not Found" };
  return {
    title: `${story.title} — Finis`,
    description: `End of ${story.title}.`,
  };
}

export default async function EndOfStoryPage({ params }: PageProps) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();

  const others = STORIES.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <ReaderHeader story={story} />
      <section
        className="dark-bg-noise dark-bg-noise-soft"
        style={{ padding: "60px 0 80px", borderTop: "1px solid var(--sepia)" }}
      >
        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: 1080,
            margin: "0 auto",
            padding: "0 24px",
            textAlign: "center",
          }}
        >
          <EndRule background="var(--dark)">
            <Ornament variant="small" className="text-sepia-2" />
          </EndRule>
          <p
            style={{
              fontFamily: "var(--font-smallcaps)",
              fontSize: 13,
              letterSpacing: ".5em",
              color: "var(--sepia-2)",
              margin: "0 0 22px",
            }}
          >
            ❦ END OF STORY ❦
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: 38,
              margin: "0 0 8px",
              color: "var(--paper)",
              letterSpacing: ".02em",
            }}
          >
            Finis. Until next Tuesday.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 14,
              color: "var(--paper)",
              maxWidth: 560,
              margin: "0 auto 26px",
              lineHeight: 1.6,
            }}
          >
            Episode the second of this series shall be set into type and posted
            upon these pages on the morrow's morrow. The terrier, we are told,
            has expressed an opinion upon the matter.
          </p>

          <div className="flex justify-center" style={{ gap: 14, flexWrap: "wrap" }}>
            <Link
              href={`/comics/${slug}?p=${story.pageCount}`}
              style={readerLinkStyle}
            >
              ← Re-read the Last Page
            </Link>
            <Link href="/" style={readerLinkStyle}>
              ← Back to the Front Page
            </Link>
          </div>

          <EndRule background="var(--dark)" margin="46px auto 14px">
            <span
              className="text-sepia-2"
              style={{
                fontFamily: "var(--font-ornament)",
                fontSize: 18,
                color: "var(--sepia-2)",
                letterSpacing: ".4em",
              }}
            >
              ❦
            </span>
          </EndRule>

          <p
            style={{
              fontFamily: "var(--font-smallcaps)",
              fontSize: 12,
              letterSpacing: ".5em",
              color: "var(--sepia-2)",
              margin: "0 0 4px",
            }}
          >
            ❦ More Stories ❦
          </p>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: 18,
              color: "var(--paper)",
              margin: "0 0 20px",
            }}
          >
            Other curiosities published this fortnight.
          </p>

          <div
            className="grid"
            style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: 28, marginTop: 14 }}
          >
            {others.map((s) => (
              <MoreCard key={s.slug} story={s} />
            ))}
          </div>
        </div>
      </section>
      <ReaderFooter />
    </>
  );
}

const readerLinkStyle: React.CSSProperties = {
  fontFamily: "var(--font-smallcaps)",
  fontSize: 13,
  letterSpacing: ".32em",
  color: "var(--paper)",
  textDecoration: "none",
  borderTop: "1px solid var(--sepia)",
  borderBottom: "1px solid var(--sepia)",
  padding: "8px 18px",
  display: "inline-block",
  marginBottom: 46,
};

function EndRule({
  children,
  background,
  margin = "0 auto 18px",
}: {
  children: React.ReactNode;
  background: string;
  margin?: string;
}) {
  return (
    <div
      className="relative"
      style={{
        margin,
        width: 520,
        height: 18,
        maxWidth: "100%",
      }}
    >
      <span
        className="absolute left-0 right-0"
        style={{ top: 6, borderTop: "1px solid var(--sepia)" }}
      />
      <span
        className="absolute left-0 right-0"
        style={{ top: 11, borderTop: "1px solid var(--sepia)" }}
      />
      <span
        className="absolute left-1/2 top-1/2"
        style={{
          transform: "translate(-50%, -50%)",
          background,
          padding: "0 14px",
          color: "var(--sepia-2)",
          lineHeight: 1,
        }}
      >
        {children}
      </span>
    </div>
  );
}

function MoreCard({ story }: { story: Story }) {
  return (
    <article style={{ textAlign: "left", color: "var(--paper)" }}>
      <Link href={`/comics/${story.slug}`} style={{ color: "inherit", textDecoration: "none" }}>
        <div
          className="relative overflow-hidden"
          style={{
            aspectRatio: "4/5",
            background: "var(--paper-2)",
            border: "1px solid var(--sepia)",
            boxShadow: "0 0 0 1px var(--dark-2), 0 0 0 3px var(--sepia)",
            marginBottom: 12,
          }}
        >
          <div className="scene-bg" />
          <div className="scene-frame" />
          <StoryIllustration slug={story.slug} />
        </div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 20,
            lineHeight: 1.1,
            margin: "8px 0 4px",
            textTransform: "uppercase",
            color: "var(--paper)",
          }}
        >
          {story.title}
        </h3>
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: 13,
            color: "var(--sepia-2)",
            margin: "0 0 6px",
          }}
        >
          {story.subtitle}
        </p>
        <span
          style={{
            fontFamily: "var(--font-smallcaps)",
            fontSize: 11,
            letterSpacing: ".32em",
            color: "var(--paper)",
            borderBottom: "1px solid var(--sepia)",
            paddingBottom: 2,
          }}
        >
          Read &nbsp;→
        </span>
      </Link>
    </article>
  );
}
