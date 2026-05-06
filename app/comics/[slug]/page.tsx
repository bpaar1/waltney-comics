import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getStory } from "@/content/stories";
import { ReaderHeader } from "@/components/ReaderHeader";
import { ReaderFooter } from "@/components/ReaderFooter";
import { ComicReader } from "@/components/ComicReader";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ p?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return { title: "Story Not Found" };
  return {
    title: story.title,
    description: story.subtitle,
    openGraph: { title: story.title, description: story.subtitle },
  };
}

export default async function ComicReaderPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { p } = await searchParams;
  const story = getStory(slug);
  if (!story) notFound();

  if (story.status === "coming-soon") {
    return <ComingSoon storyTitle={story.title} subtitle={story.subtitle} />;
  }

  // Default to page 1 if no ?p= or invalid value
  const requestedPage = parseInt(p ?? "", 10);
  if (!Number.isFinite(requestedPage) || requestedPage < 1) {
    redirect(`/comics/${slug}?p=1`);
  }
  if (requestedPage > story.pageCount) {
    redirect(`/comics/${slug}/end`);
  }

  return (
    <>
      <ReaderHeader story={story} />
      <ComicReader story={story} currentPage={requestedPage} />
      <ReaderFooter />
    </>
  );
}

function ComingSoon({ storyTitle, subtitle }: { storyTitle: string; subtitle: string }) {
  return (
    <main
      className="dark-bg-noise"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 24px",
        textAlign: "center",
      }}
    >
      <div style={{ position: "relative", zIndex: 1, maxWidth: 640 }}>
        <p
          style={{
            fontFamily: "var(--font-smallcaps)",
            fontSize: 13,
            letterSpacing: ".5em",
            color: "var(--sepia-2)",
            margin: "0 0 18px",
          }}
        >
          ❦ Coming Soon ❦
        </p>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: 48,
            color: "var(--paper)",
            margin: "0 0 14px",
            textTransform: "uppercase",
            lineHeight: 1.05,
          }}
        >
          {storyTitle}
        </h1>
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: 18,
            color: "var(--sepia-2)",
            margin: "0 0 30px",
          }}
        >
          {subtitle}
        </p>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 14,
            color: "var(--paper)",
            lineHeight: 1.6,
            margin: "0 0 30px",
          }}
        >
          This serial is presently being set into type. The Editors anticipate
          its appearance in a forthcoming edition.
        </p>
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-smallcaps)",
            fontSize: 13,
            letterSpacing: ".32em",
            color: "var(--paper)",
            textDecoration: "none",
            borderTop: "1px solid var(--sepia)",
            borderBottom: "1px solid var(--sepia)",
            padding: "8px 18px",
            display: "inline-block",
          }}
        >
          ← Back to the Front Page
        </Link>
      </div>
    </main>
  );
}
