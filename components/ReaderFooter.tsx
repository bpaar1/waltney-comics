export function ReaderFooter() {
  return (
    <footer
      className="text-center"
      style={{
        background: "var(--dark-2)",
        color: "var(--sepia-2)",
        padding: "18px 24px",
        fontFamily: "var(--font-smallcaps)",
        fontSize: 10,
        letterSpacing: ".34em",
      }}
    >
      Waltney Comics &nbsp;·&nbsp; Argyle Street &nbsp;·&nbsp;{" "}
      <em
        style={{
          fontFamily: "var(--font-italic)",
          fontStyle: "italic",
          textTransform: "none",
          letterSpacing: ".04em",
          color: "var(--paper)",
        }}
      >
        Established 2026
      </em>
    </footer>
  );
}
