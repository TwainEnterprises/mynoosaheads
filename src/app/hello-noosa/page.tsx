// src/app/hello-noosa/page.tsx — the MDX route, rebuilt in the v2 design
// system (MSN-3101).
//
// Demonstrates the full MDX pipeline:
//   1. content/posts/hello-noosa.mdx is the canonical MDX file
//   2. lib/posts.ts loads it, parses frontmatter (gray-matter), computes
//      reading time (reading-time)
//   3. next-mdx-remote/rsc renders the MDX body server-side with our
//      custom mdxComponents map
//
// MSN-3101 changes:
//   * The page body now renders in the v2 design system (v2-root, v2 bands,
//     v2 prose) instead of the v1 Tailwind shell.
//   * DOUBLE h1 FIXED. The page header renders the post title as the
//     document's single <h1>, and the MDX body opens with the same title as
//     an <h1>. The MDX heading is demoted to an <h2> for this route only —
//     the shared mdxComponents map is untouched, so any future post that
//     relies on its own h1 is unaffected.
//   * REWORK (Victor B2): the h1 count was right but the title still printed
//     TWICE (the h1, and an h2 with the identical string 40px below it).
//     The duplicated opening heading is now stripped from the rendered MDX
//     body, so the title appears exactly ONCE on the page.
//   * The route now publishes its own canonical (/hello-noosa) instead of
//     inheriting the site-wide "/".

import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { MDXComponents } from "mdx/types";
import { getPostBySlug } from "@/lib/posts";
import { SPRINT } from "@/data/site";
import { mdxComponents } from "@/components/mdxComponents";
import "../../components/ui/v2/v2.css";

export const dynamic = "force-static";

export function generateMetadata() {
  const post = getPostBySlug("hello-noosa");
  if (!post) return { title: "Not found" };
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    alternates: { canonical: "/hello-noosa" },
  };
}

/**
 * The page's own component map: the shared v1 map, re-pointed at the v2
 * type styles, and with h1 demoted to h2 so the document keeps exactly one
 * h1 even if a future post body opens with its own heading.
 */
const MDX_COMPONENTS_V2: MDXComponents = {
  ...mdxComponents,
  h1: (props) => <h2 className="v2-h2-sm" {...props} />,
  h2: (props) => (
    <h2
      className="v2-h2-sm"
      style={{ marginTop: "2.25rem", marginBottom: "0.85rem" }}
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="v2-h3"
      style={{ marginTop: "1.75rem", marginBottom: "0.75rem" }}
      {...props}
    />
  ),
  p: (props) => <p {...props} />,
  ul: (props) => <ul {...props} />,
  ol: (props) => <ol {...props} />,
  li: (props) => <li {...props} />,
  blockquote: (props) => (
    <blockquote
      style={{
        margin: "0 0 1.15rem",
        paddingLeft: "1.15rem",
        borderLeft: "3px solid var(--v2-gold-500)",
        fontStyle: "italic",
        color: "var(--v2-ink-700)",
      }}
      {...props}
    />
  ),
  code: (props) => (
    <code
      className="v2-code"
      style={{ margin: "0 0.15rem" }}
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="v2-code"
      style={{
        display: "block",
        overflowX: "auto",
        padding: "1rem",
        marginBottom: "1.15rem",
      }}
      {...props}
    />
  ),
  hr: (props) => (
    <hr
      style={{
        border: "none",
        borderTop: "1px solid var(--v2-platinum)",
        margin: "2rem 0",
      }}
      {...props}
    />
  ),
};

export default function HelloNoosaPage() {
  const post = getPostBySlug("hello-noosa");
  if (!post) {
    return (
      <div className="v2-root">
        <section className="v2-band v2-band--light">
          <div className="v2-container">
            <h1 className="v2-h2">Post not found</h1>
            <div className="v2-prose" style={{ marginTop: "1.5rem" }}>
              <p>
                The hello-noosa MDX file is missing from content/posts/.
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const { frontmatter, readingMinutes } = post;
  const tags = frontmatter.tags ?? [];

  /*
   * MSN-3101 REWORK (Victor B2) — the post title was rendered TWICE: once
   * as this page's <h1>, and again as the opening heading of the MDX body,
   * which carries the same title. The heading level was already correct (one
   * h1), but the visible duplication is a defect on a public page.
   *
   * Fix: the title is printed ONCE, in the page <h1> below. The duplicated
   * opening heading is stripped from the MDX source at render time, so the
   * post body starts at its first paragraph. Nothing is hidden with CSS and
   * nothing is left as a screen-reader-only copy: the string appears in the
   * document exactly once.
   *
   * The canonical MDX file in content/posts/ is untouched — the title line
   * stays in the source, and the page still has exactly one h1.
   */
  const bodyWithoutDuplicateTitle = post.body.replace(/^\s*#\s+[^\n]*\n+/, "");

  return (
    <div className="v2-root">
      <section className="v2-band v2-band--light" aria-labelledby="post-title">
        <div className="v2-container">
          <Link
            href="/"
            className="v2-eyebrow-pill"
            style={{ textDecoration: "none" }}
          >
            <span aria-hidden="true">←</span> Back to home
          </Link>

          <header style={{ marginTop: "1.75rem", marginBottom: "2.25rem" }}>
            <p className="v2-eyebrow v2-eyebrow--gold">
              {SPRINT.id} · {SPRINT.title}
            </p>
            <h1 id="post-title" className="v2-h2" style={{ marginTop: "0.75rem" }}>
              {frontmatter.title}
            </h1>
            {frontmatter.description ? (
              <p className="v2-lead" style={{ marginTop: "1rem" }}>
                {frontmatter.description}
              </p>
            ) : null}
            <div
              style={{
                marginTop: "1.25rem",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.75rem 1.25rem",
                fontFamily: "var(--font-body)",
                fontSize: "0.8125rem",
                color: "var(--v2-ink-500)",
              }}
            >
              {frontmatter.date ? <span>{frontmatter.date}</span> : null}
              {frontmatter.date ? <span aria-hidden="true">·</span> : null}
              <span>{readingMinutes} min read</span>
              {tags.length > 0 ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          borderRadius: "999px",
                          backgroundColor: "var(--v2-platinum)",
                          padding: "0.15rem 0.6rem",
                          fontSize: "0.625rem",
                          textTransform: "uppercase",
                          letterSpacing: "0.12em",
                          fontWeight: 600,
                          color: "var(--v2-ink-700)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </span>
                </>
              ) : null}
            </div>
          </header>

          <hr
            style={{
              border: "none",
              borderTop: "1px solid var(--v2-platinum)",
              margin: "0 0 2rem",
            }}
          />

          <div className="v2-prose">
            <MDXRemote
              source={bodyWithoutDuplicateTitle}
              components={MDX_COMPONENTS_V2}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
