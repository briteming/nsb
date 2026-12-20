import Link from "next/link";

import { Layout, Bio, SEO } from "@components/common";

function pageHref(page) {
  return page === 1 ? "/" : `/page/${page}`;
}

export default function PostsIndex({ posts, page, pageCount }) {
  return (
    <Layout>
      <SEO title={page === 1 ? "All posts" : `All posts (Page ${page})`} />
      <Bio className="my-14" />
      {posts.map(({ frontmatter: { title, description, date }, slug }) => (
        <article key={slug}>
          <header className="mb-2">
            <h3 className="mb-2">
              <Link href={"/posts/[slug]"} as={`/posts/${slug}`}>
                <a className="text-4xl font-bold text-yellow-600 font-display">
                  {title}
                </a>
              </Link>
            </h3>
            <span className="text-sm">{date}</span>
          </header>
          <section>
            <p className="mb-8 text-lg">{description}</p>
          </section>
        </article>
      ))}
      {pageCount > 1 && (
        <nav
          aria-label="Posts pagination"
          className="my-10 grid grid-cols-3 items-center gap-2 text-sm sm:text-base"
        >
          <div>
            {page > 1 && (
              <Link href={pageHref(page - 1)}>
                <a className="font-bold underline">← Newer posts</a>
              </Link>
            )}
          </div>
          <span aria-current="page" className="text-center">
            Page {page} of {pageCount}
          </span>
          <div className="text-right">
            {page < pageCount && (
              <Link href={pageHref(page + 1)}>
                <a className="font-bold underline">Older posts →</a>
              </Link>
            )}
          </div>
        </nav>
      )}
    </Layout>
  );
}
