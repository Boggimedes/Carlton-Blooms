import { i as useAlbums, s as Button } from "./router-CdLvjvBy.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, Bug, Camera, Flower2, Heart, Leaf, PartyPopper, Shovel, Sprout, Sun, Users } from "lucide-react";
//#region src/routes/photos.tsx?tsr-split=component
var fallbackIcon = {
	icon: Camera,
	color: "text-sage-dark"
};
var icons = {
	users: {
		icon: Users,
		color: "text-sage-dark"
	},
	sprout: {
		icon: Sprout,
		color: "text-sage-dark"
	},
	shovel: {
		icon: Shovel,
		color: "text-foreground"
	},
	party: {
		icon: PartyPopper,
		color: "text-goldenrod"
	},
	flower: {
		icon: Flower2,
		color: "text-sage-dark"
	},
	leaf: {
		icon: Leaf,
		color: "text-sage-dark"
	},
	bug: {
		icon: Bug,
		color: "text-sage-dark"
	},
	sun: {
		icon: Sun,
		color: "text-goldenrod"
	},
	heart: {
		icon: Heart,
		color: "text-earth-light"
	}
};
function PhotosPage() {
	return /* @__PURE__ */ jsxs("main", {
		className: "flex-1",
		children: [
			/* @__PURE__ */ jsx("section", {
				className: "bg-muted py-16 sm:py-24",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-foreground",
							children: [/* @__PURE__ */ jsx(Camera, {
								className: "h-3.5 w-3.5 text-sage-dark",
								"aria-hidden": "true"
							}), "Around Carlton"]
						}),
						/* @__PURE__ */ jsx("h1", {
							className: "mt-6 font-serif text-4xl font-semibold text-foreground sm:text-5xl",
							children: "Photos"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mx-auto mt-5 max-w-2xl text-lg text-muted-foreground",
							children: "You may have seen us in the paper, at Fun Days, or on the neighborhood feed. Here is what we actually do — the people, the places, and the pollinators."
						})
					]
				})
			}),
			/* @__PURE__ */ jsx(Galleries, {}),
			/* @__PURE__ */ jsx("section", {
				className: "bg-earth py-16 text-earth-foreground sm:py-20",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8",
					children: [
						/* @__PURE__ */ jsx("h2", {
							className: "font-serif text-3xl font-semibold sm:text-4xl",
							children: "See a familiar face? Come join us."
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mx-auto mt-4 max-w-2xl text-lg opacity-90",
							children: "Planting days are open to everyone, no experience needed. Bring gloves and a friend."
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-8 flex flex-wrap justify-center gap-4",
							children: [/* @__PURE__ */ jsx(Button, {
								asChild: true,
								size: "lg",
								variant: "secondary",
								children: /* @__PURE__ */ jsx(Link, {
									to: "/contact",
									children: "Join our dig"
								})
							}), /* @__PURE__ */ jsx(Button, {
								asChild: true,
								size: "lg",
								variant: "outline",
								children: /* @__PURE__ */ jsxs(Link, {
									to: "/our-projects",
									children: ["See our projects", /* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 h-4 w-4" })]
								})
							})]
						})
					]
				})
			})
		]
	});
}
function Galleries() {
	const { data: albums, isPending, isError } = useAlbums();
	if (isPending) return /* @__PURE__ */ jsx("section", {
		className: "bg-background py-16 sm:py-24",
		"aria-busy": "true",
		children: /* @__PURE__ */ jsx("div", {
			className: "mx-auto grid max-w-screen-2xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8",
			children: Array.from({ length: 6 }, (_, i) => /* @__PURE__ */ jsx("div", { className: "aspect-[4/3] animate-pulse rounded-2xl bg-muted" }, i))
		})
	});
	if (isError) return /* @__PURE__ */ jsx("section", {
		className: "bg-background py-16 text-center text-muted-foreground",
		children: "The photos could not be loaded just now. Please try again in a moment."
	});
	return albums.map((album, i) => /* @__PURE__ */ jsx(GallerySection, {
		album,
		background: i % 2 ? "bg-muted/50" : "bg-background"
	}, album.slug));
}
function GallerySection({ album, background }) {
	const { icon: Icon, color } = icons[album.icon] ?? fallbackIcon;
	return /* @__PURE__ */ jsx("section", {
		id: album.slug,
		className: `${background} py-16 sm:py-24`,
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "max-w-3xl",
				children: [
					album.eyebrow && /* @__PURE__ */ jsxs("div", {
						className: "inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground",
						children: [/* @__PURE__ */ jsx(Icon, {
							className: `h-3.5 w-3.5 ${color}`,
							"aria-hidden": "true"
						}), album.eyebrow]
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-5 font-serif text-3xl font-semibold text-foreground sm:text-4xl",
						children: album.title
					}),
					album.intro && /* @__PURE__ */ jsx("p", {
						className: "mt-4 text-lg leading-relaxed text-muted-foreground",
						children: album.intro
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
				children: album.photos.map((photo) => /* @__PURE__ */ jsxs("figure", {
					className: "group overflow-hidden rounded-2xl border border-border/50 bg-card shadow-sm transition-shadow hover:shadow-lg",
					children: [/* @__PURE__ */ jsx("div", {
						className: "overflow-hidden",
						children: /* @__PURE__ */ jsx("img", {
							src: photo.small,
							srcSet: `${photo.small} 800w, ${photo.src} 2000w`,
							sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
							alt: photo.alt || `Photo from ${album.title}`,
							width: photo.width,
							height: photo.height,
							loading: "lazy",
							decoding: "async",
							className: "aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
						})
					}), photo.caption && /* @__PURE__ */ jsx("figcaption", {
						className: "px-4 py-3 text-sm text-muted-foreground",
						children: photo.caption
					})]
				}, photo.src))
			})]
		})
	});
}
//#endregion
export { PhotosPage as component };
