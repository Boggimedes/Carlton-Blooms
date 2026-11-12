import { createFileRoute, Link } from "@tanstack/react-router";
import { Newspaper } from "lucide-react";

import { postDate, usePosts } from "@/lib/content";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — Carlton Pollinator Project" },
      {
        name: "description",
        content:
          "News from the Carlton Pollinator Project: planting days, garden updates, and the pollinators we grow habitat for.",
      },
      { property: "og:title", content: "Blog — Carlton Pollinator Project" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const { data: posts, isPending, isError } = usePosts();

  return (
    <main className="flex-1">
      <section className="bg-muted py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-foreground">
            <Newspaper
              className="h-3.5 w-3.5 text-sage-dark"
              aria-hidden="true"
            />
            From the gardens
          </div>
          <h1 className="mt-6 font-serif text-4xl font-semibold text-foreground sm:text-5xl">
            Blog
          </h1>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:px-8">
          {isPending &&
            Array.from({ length: 3 }, (_, i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-2xl bg-muted"
              />
            ))}
          {isError && (
            <p className="text-center text-muted-foreground">
              The blog could not be loaded just now. Please try again in a
              moment.
            </p>
          )}
          {posts?.length === 0 && (
            <p className="text-center text-muted-foreground">
              No posts yet — check back soon.
            </p>
          )}
          {posts?.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group grid overflow-hidden rounded-2xl border border-border/50 bg-card shadow-sm transition-shadow hover:shadow-lg sm:grid-cols-[18rem_1fr]"
            >
              {post.cover && (
                <img
                  src={post.cover.small}
                  alt=""
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full object-cover sm:aspect-auto"
                />
              )}
              <div className="p-6 sm:p-8">
                <p className="text-sm text-muted-foreground">
                  {postDate(post.published_at)}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-foreground group-hover:text-sage-dark">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="mt-3 text-muted-foreground">{post.excerpt}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
