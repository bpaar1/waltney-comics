import { Masthead } from "./Masthead";

/**
 * Reusable broadsheet shell — paper background, masthead, slot for content.
 * Used by /archive, /about, /contact and any other secondary pages so they
 * remain visually inside the same publication.
 */
export function PaperShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen" style={{ paddingBottom: 64, paddingTop: 32 }}>
      <article
        className="paper-bg"
        style={{ width: 1280, margin: "0 auto", padding: "36px 44px 56px" }}
      >
        <div className="paper-bg-content">
          <Masthead />
          {children}
        </div>
      </article>
    </main>
  );
}
