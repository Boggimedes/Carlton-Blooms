import { a as usePost, n as Route, r as postDate } from "./router-DIBFOWo-.js";
import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ArrowLeft } from "lucide-react";
//#region src/routes/blog.$slug.tsx?tsr-split=component
function PostPage() {
	const { slug } = Route.useParams();
	const { data: post, isPending, isError } = usePost(slug);
	useEffect(() => {
		if (post) document.title = `${post.title} — Carlton Pollinator Project`;
	}, [post]);
	return /* @__PURE__ */ jsx("main", {
		className: "flex-1 bg-background py-12 sm:py-16",
		children: /* @__PURE__ */ jsxs("article", {
			className: "mx-auto max-w-3xl px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ jsxs(Link, {
					to: "/blog",
					className: "inline-flex items-center gap-2 text-sm font-medium text-sage-dark hover:underline",
					children: [/* @__PURE__ */ jsx(ArrowLeft, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), "All posts"]
				}),
				isPending && /* @__PURE__ */ jsx("div", { className: "mt-8 h-96 animate-pulse rounded-2xl bg-muted" }),
				isError && /* @__PURE__ */ jsx("p", {
					className: "mt-8 text-lg text-muted-foreground",
					children: "This post isn't here. It may have moved, or it hasn't been published yet."
				}),
				post && /* @__PURE__ */ jsxs(Fragment, { children: [
					/* @__PURE__ */ jsx("p", {
						className: "mt-8 text-sm text-muted-foreground",
						children: postDate(post.published_at)
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "mt-2 font-serif text-4xl font-semibold text-foreground sm:text-5xl",
						children: post.title
					}),
					post.cover && /* @__PURE__ */ jsx("img", {
						src: post.cover.src,
						alt: "",
						className: "mt-8 w-full rounded-2xl border border-border/50 object-cover"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "post-body mt-8",
						dangerouslySetInnerHTML: { __html: post.body }
					})
				] })
			]
		})
	});
}
//#endregion
export { PostPage as component };
