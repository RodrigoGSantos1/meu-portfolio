import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { projects } from "./data/projects";
import { routing } from "./i18n/routing";

const intlProxy = createMiddleware(routing);
const knownSlugs = new Set(projects.map((project) => project.slug));
const projectPath = new RegExp(
  `^/(?:${routing.locales.join("|")})/projects/([^/]+)/?$`,
);

export default function proxy(request: NextRequest) {
  const match = projectPath.exec(request.nextUrl.pathname);

  // The case study streams inside <Suspense>, so a missing slug would otherwise answer 200.
  // Rewriting to the catch-all (which calls notFound() while prerendering) keeps a real 404 status.
  if (match && !knownSlugs.has(match[1])) {
    const url = request.nextUrl.clone();
    url.pathname = url.pathname.replace("/projects/", "/not-found/");
    return NextResponse.rewrite(url, { status: 404 });
  }

  return intlProxy(request);
}

export const config = {
  // Skip API, Next internals, Vercel internals and any path with a file extension.
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
