import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bug,
  Camera,
  Flower2,
  Heart,
  Leaf,
  PartyPopper,
  Shovel,
  Sprout,
  Sun,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAlbums, type Album } from "@/lib/content";

export const Route = createFileRoute("/photos")({
  head: () => ({
    meta: [
      { title: "Photos — Carlton Pollinator Project" },
      {
        name: "description",
        content:
          "Photos of Carlton Pollinator Project volunteers and planting days, our Carlton Fun Days festival booth, and the bees, butterflies, and gardens we grow habitat for.",
      },
      { property: "og:title", content: "Photos — Carlton Pollinator Project" },
      {
        property: "og:description",
        content:
          "Faces, places, and pollinators from around Carlton, Oregon — volunteers at work, Fun Days festival moments, and gardens in bloom.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PhotosPage,
});

type AlbumIcon = { icon: LucideIcon; color: string };

const fallbackIcon: AlbumIcon = { icon: Camera, color: "text-sage-dark" };

const icons: Partial<Record<string, AlbumIcon>> = {
  users: { icon: Users, color: "text-sage-dark" },
  sprout: { icon: Sprout, color: "text-sage-dark" },
  shovel: { icon: Shovel, color: "text-foreground" },
  party: { icon: PartyPopper, color: "text-goldenrod" },
  flower: { icon: Flower2, color: "text-sage-dark" },
  leaf: { icon: Leaf, color: "text-sage-dark" },
  bug: { icon: Bug, color: "text-sage-dark" },
  sun: { icon: Sun, color: "text-goldenrod" },
  heart: { icon: Heart, color: "text-earth-light" },
};

function PhotosPage() {
  return (
    <main className="flex-1">
      {/* Page hero */}
      <section className="bg-muted py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-foreground">
            <Camera className="h-3.5 w-3.5 text-sage-dark" aria-hidden="true" />
            Around Carlton
          </div>
          <h1 className="mt-6 font-serif text-4xl font-semibold text-foreground sm:text-5xl">
            Photos
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            You may have seen us in the paper, at Fun Days, or on the
            neighborhood feed. Here is what we actually do — the people, the
            places, and the pollinators.
          </p>
        </div>
      </section>

      <Galleries />

      {/* CTA */}
      <section className="bg-earth py-16 text-earth-foreground sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
            See a familiar face? Come join us.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg opacity-90">
            Planting days are open to everyone, no experience needed. Bring
            gloves and a friend.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact">Join our dig</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/our-projects">
                See our projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

function Galleries() {
  const { data: albums, isPending, isError } = useAlbums();

  if (isPending) {
    return (
      <section className="bg-background py-16 sm:py-24" aria-busy="true">
        <div className="mx-auto grid max-w-screen-2xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="aspect-[4/3] animate-pulse rounded-2xl bg-muted"
            />
          ))}
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="bg-background py-16 text-center text-muted-foreground">
        The photos could not be loaded just now. Please try again in a moment.
      </section>
    );
  }

  return albums.map((album, i) => (
    <GallerySection
      key={album.slug}
      album={album}
      background={i % 2 ? "bg-muted/50" : "bg-background"}
    />
  ));
}

function GallerySection({
  album,
  background,
}: {
  album: Album;
  background: string;
}) {
  const { icon: Icon, color } = icons[album.icon] ?? fallbackIcon;

  return (
    <section id={album.slug} className={`${background} py-16 sm:py-24`}>
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {album.eyebrow && (
            <div className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground">
              <Icon className={`h-3.5 w-3.5 ${color}`} aria-hidden="true" />
              {album.eyebrow}
            </div>
          )}
          <h2 className="mt-5 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
            {album.title}
          </h2>
          {album.intro && (
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {album.intro}
            </p>
          )}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {album.photos.map((photo) => (
            <figure
              key={photo.src}
              className="group overflow-hidden rounded-2xl border border-border/50 bg-card shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="overflow-hidden">
                <img
                  src={photo.small}
                  srcSet={`${photo.small} 800w, ${photo.src} 2000w`}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  alt={photo.alt || `Photo from ${album.title}`}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              {photo.caption && (
                <figcaption className="px-4 py-3 text-sm text-muted-foreground">
                  {photo.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
