"use client";

import "@/styles/site.css";

/** Last-resort error boundary for failures in the root layout itself. */
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  return (
    <html lang="en-IN">
      <body>
        <main id="main" className="is-inner">
          <section className="error-page">
            <div className="container container--narrow">
              <p className="error-page__code" aria-hidden="true">500</p>
              <h1>Something went wrong</h1>
              <p className="lead">An unexpected error occurred while processing your request. Please try again shortly.</p>
              {/* Plain links on purpose: the root layout failed, so a full page load is the safest recovery. */}
              <div className="cluster" style={{ justifyContent: "center", marginTop: "var(--s-6)" }}>
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a className="btn btn-primary" href="/">Go to the homepage</a>
                <a className="btn btn-secondary" href="/contact">Contact us</a>
              </div>
              {error.digest && (
                <p className="xsmall muted" style={{ marginTop: "var(--s-6)" }}>
                  Reference for support: <code>{error.digest}</code>
                </p>
              )}
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
