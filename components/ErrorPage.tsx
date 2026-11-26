import Link from "next/link";

export const ERROR_TEXT: Record<number, { title: string; message: string }> = {
  404: { title: "Page not found", message: "The page you're looking for doesn't exist or may have moved." },
  429: { title: "Too many requests", message: "You've sent several requests in a short time. Please wait a few minutes and try again." },
  400: { title: "Something went wrong with that request", message: "Please go back and try again." },
  500: { title: "Something went wrong", message: "An unexpected error occurred while processing your request. Please try again shortly." },
};

export function errorText(code: number) {
  return ERROR_TEXT[code] ?? ERROR_TEXT[500];
}

/** Status page (port of Views/Shared/Error.cshtml). */
export function ErrorPage({ code, reference }: { code: number; reference?: string }) {
  const { title, message } = errorText(code);
  return (
    <section className="error-page">
      <div className="container container--narrow">
        <p className="error-page__code" aria-hidden="true">{code}</p>
        <h1>{title}</h1>
        <p className="lead">{message}</p>
        <div className="cluster" style={{ justifyContent: "center", marginTop: "var(--s-6)" }}>
          <Link className="btn btn-primary" href="/">Go to the homepage</Link>
          <Link className="btn btn-secondary" href="/contact">Contact us</Link>
        </div>
        {reference && code >= 500 && (
          <p className="xsmall muted" style={{ marginTop: "var(--s-6)" }}>
            Reference for support: <code>{reference}</code>
          </p>
        )}
      </div>
    </section>
  );
}
