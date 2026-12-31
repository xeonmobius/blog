import { NextResponse } from "next/server";

// Temporary: hides the portfolio. Delete this file to bring the site back.
const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Back soon | Shannon Chowdhury</title>
<style>
body{margin:0;min-height:100vh;min-height:100svh;display:grid;align-content:center;padding:2rem max(1.5rem,8vw);box-sizing:border-box;background:#d8e4fa;color:#0f1d3d;font:1.25rem/1.5 "Helvetica Neue",Arial,sans-serif}
h1{margin:0;font-size:clamp(3rem,9vw,6rem);line-height:1;letter-spacing:-.035em}
p{max-width:34rem;margin:1.5rem 0 0}
a{color:inherit;font-weight:600;text-underline-offset:.25em}
</style>
</head>
<body>
<main>
<h1>Back soon</h1>
<p>Shannon Chowdhury’s portfolio is offline while it is being updated.</p>
<p>Need help with an app? <a href="/halcyon-times">Go to Halcyon Times Inc.</a></p>
</main>
</body>
</html>`;

export function proxy() {
  return new NextResponse(page, {
    status: 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Retry-After": "86400",
      "Cache-Control": "no-store",
    },
  });
}

// Halcyon Times, its assets and robots.txt stay available.
export const config = {
  matcher: [
    "/",
    "/((?!halcyon-times$|_next/static/|_next/image$|images/|trademarks/|favicon.ico$|robots.txt$|api/check-auth$|api/authenticate$).*)",
  ],
};
