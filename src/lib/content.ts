import { useQuery } from "@tanstack/react-query";

// The gallery and blog are edited at carltonblooms.org/admin and read here at runtime.

export type Image = { src: string; small: string };

export type Photo = Image & {
  width: number;
  height: number;
  alt: string;
  caption: string | null;
};

export type Album = {
  slug: string;
  title: string;
  eyebrow: string | null;
  icon: string;
  intro: string | null;
  photos: Photo[];
};

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string | null;
  cover: Image | null;
  published_at: string;
};

export type Post = PostSummary & { body: string };

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(path, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`${path} answered ${res.status}`);
  return res.json() as Promise<T>;
}

export const useAlbums = () =>
  useQuery({
    queryKey: ["albums"],
    queryFn: () => getJson<Album[]>("/api/albums"),
  });

export const usePosts = () =>
  useQuery({
    queryKey: ["posts"],
    queryFn: () => getJson<PostSummary[]>("/api/posts"),
  });

export const usePost = (slug: string) =>
  useQuery({
    queryKey: ["post", slug],
    queryFn: () => getJson<Post>(`/api/posts/${encodeURIComponent(slug)}`),
    retry: false,
  });

export const postDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
