import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/jobs(.*)",
  "/saved(.*)",
  "/applications(.*)",
  "/resume-optimizer(.*)",
  "/cover-letter(.*)",
  "/interview-prep(.*)",
  "/profile(.*)",
  "/billing(.*)",
  "/recruiter(.*)",
  "/admin(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: ["/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|png|gif|svg|ico|woff2?|ttf|map)).*)", "/(api|trpc)(.*)"],
};
