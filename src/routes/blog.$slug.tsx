import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { postDate, usePost } from "@/lib/content";

export const Route = createFileRoute("/blog/$slug")({
  component: PostPage,
});

function PostPage() {
  const { slug } = Route.useParams();
  const { data: post, isPending, isError } = usePost(slug);

  useEffect(() => {
    if (post) document.title = `${post.title} — Carlton Pollinator Project`;
  }, [post]);

  return (
    <main className="flex-1 bg-background py-12 sm:py-16">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-sage-dark hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All posts
        </Link>

        {isPending && (
          <div className="mt-8 h-96 animate-pulse rounded-2xl bg-muted" />
        )}

        {isError && (
          <p className="mt-8 text-lg text-muted-foreground">
            This post isn't here. It may have moved, or it hasn't been published
            yet.
          </p>
        )}

        {post && (
          <>
            <p className="mt-8 text-sm text-muted-foreground">
              {postDate(post.published_at)}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold text-foreground sm:text-5xl">
              {post.title}
            </h1>
            {post.cover && (
              <img
                src={post.cover.src}
                alt=""
                className="mt-8 w-full rounded-2xl border border-border/50 object-cover"
              />
            )}
            <div
              className="post-body mt-8"
              dangerouslySetInnerHTML={{ __html: post.body }}
            />
          </>
        )}
      </article>
    </main>
  );
}
