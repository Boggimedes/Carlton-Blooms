import { o as usePosts, r as postDate } from "./router-DIBFOWo-.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { Newspaper } from "lucide-react";
//#region src/routes/blog.index.tsx?tsr-split=component
function BlogPage() {
	const { data: posts, isPending, isError } = usePosts();
	return /* @__PURE__ */ jsxs("main", {
		className: "flex-1",
		children: [/* @__PURE__ */ jsx("section", {
			className: "bg-muted py-16 sm:py-24",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-foreground",
					children: [/* @__PURE__ */ jsx(Newspaper, {
						className: "h-3.5 w-3.5 text-sage-dark",
						"aria-hidden": "true"
					}), "From the gardens"]
				}), /* @__PURE__ */ jsx("h1", {
					className: "mt-6 font-serif text-4xl font-semibold text-foreground sm:text-5xl",
					children: "Blog"
				})]
			})
		}), /* @__PURE__ */ jsx("section", {
			className: "bg-background py-16 sm:py-20",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:px-8",
				children: [
					isPending && Array.from({ length: 3 }, (_, i) => /* @__PURE__ */ jsx("div", { className: "h-40 animate-pulse rounded-2xl bg-muted" }, i)),
					isError && /* @__PURE__ */ jsx("p", {
						className: "text-center text-muted-foreground",
						children: "The blog could not be loaded just now. Please try again in a moment."
					}),
					posts?.length === 0 && /* @__PURE__ */ jsx("p", {
						className: "text-center text-muted-foreground",
						children: "No posts yet — check back soon."
					}),
					posts?.map((post) => /* @__PURE__ */ jsxs(Link, {
						to: "/blog/$slug",
						params: { slug: post.slug },
						className: "group grid overflow-hidden rounded-2xl border border-border/50 bg-card shadow-sm transition-shadow hover:shadow-lg sm:grid-cols-[18rem_1fr]",
						children: [post.cover && /* @__PURE__ */ jsx("img", {
							src: post.cover.small,
							alt: "",
							loading: "lazy",
							className: "aspect-[4/3] h-full w-full object-cover sm:aspect-auto"
						}), /* @__PURE__ */ jsxs("div", {
							className: "p-6 sm:p-8",
							children: [
								/* @__PURE__ */ jsx("p", {
									className: "text-sm text-muted-foreground",
									children: postDate(post.published_at)
								}),
								/* @__PURE__ */ jsx("h2", {
									className: "mt-2 font-serif text-2xl font-semibold text-foreground group-hover:text-sage-dark",
									children: post.title
								}),
								post.excerpt && /* @__PURE__ */ jsx("p", {
									className: "mt-3 text-muted-foreground",
									children: post.excerpt
								})
							]
						})]
					}, post.slug))
				]
			})
		})]
	});
}
//#endregion
export { BlogPage as component };
