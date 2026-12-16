import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from routers import (
    chat,
    gallery,
    newsletter,
    pages,
    payments,
    sponsors,
    submissions,
    youtube,
)

# Load backend-only secrets before handling any API requests.
load_dotenv(os.path.join(os.path.dirname(__file__), ".env"))

app = FastAPI(title="BAI Backend API")

# Explicit origin allowlist: wildcard origins combined with credentials are
# rejected by browsers and expose the API to any site. Extend via env if needed.
allowed_origins = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173,https://baionline.in,https://www.baionline.in,https://www.baipune.org,https://baipune.org",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Compress text responses (HTML, JS, CSS, JSON); images and PDFs are already compressed.
class TextOnlyGZip(GZipMiddleware):
    """GZip that leaves images and documents alone: they are already compressed."""

    async def __call__(self, scope, receive, send):
        if scope["type"] == "http" and scope["path"].startswith(("/images/", "/documents/")):
            await self.app(scope, receive, send)
        else:
            await super().__call__(scope, receive, send)


app.add_middleware(TextOnlyGZip, minimum_size=500)

SECURITY_HEADERS = {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(self)",
    # Only directives that cannot block the Razorpay, reCAPTCHA, YouTube or font loads.
    # shortcut: no script-src/style-src yet, add one once report-only testing shows what loads.
    "Content-Security-Policy": "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'",
}


@app.middleware("http")
async def add_security_and_cache_headers(request: Request, call_next):
    response = await call_next(request)
    for name, value in SECURITY_HEADERS.items():
        response.headers.setdefault(name, value)
    if request.headers.get("x-forwarded-proto", request.url.scheme) == "https":
        response.headers.setdefault("Strict-Transport-Security", "max-age=31536000")
    path = request.url.path
    if response.status_code == 200 and "cache-control" not in response.headers:
        if path.startswith("/assets/"):  # Vite fingerprints these filenames, so they never change
            response.headers["Cache-Control"] = "public, max-age=31536000, immutable"
        elif path.startswith("/images/"):  # same filename can be replaced, so keep it short
            response.headers["Cache-Control"] = "public, max-age=604800"
        elif response.headers.get("content-type", "").startswith("text/html"):
            response.headers["Cache-Control"] = "no-cache"  # always revalidate so a deploy shows at once
    return response


# Include API Routers first
app.include_router(pages.router)
app.include_router(chat.router)
app.include_router(submissions.router)
app.include_router(payments.router)
app.include_router(sponsors.router)
app.include_router(gallery.router)
app.include_router(youtube.router)
app.include_router(newsletter.router)

# Mount frontend assets if built
frontend_dist = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend", "dist"))
assets_dir = os.path.join(frontend_dist, "assets")
images_dir = os.path.join(frontend_dist, "images")

if os.path.exists(assets_dir):
    app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")
if os.path.exists(images_dir):
    app.mount("/images", StaticFiles(directory=images_dir), name="images")

@app.get("/favicon.ico")
def serve_favicon():
    fav = os.path.join(frontend_dist, "favicon.ico")
    if os.path.exists(fav):
        return FileResponse(fav)


# Catch-all to serve index.html for React Router (Single Page App)
@app.get("/{catchall:path}")
def serve_react_app(catchall: str):
    if catchall == "api" or catchall.startswith("api/"):
        raise HTTPException(status_code=404, detail="API route not found")

    index_file = os.path.join(frontend_dist, "index.html")
    if os.path.exists(index_file):
        return FileResponse(index_file)
        
    return {"message": "Welcome to BAI Backend API. Frontend build not found. Run 'npm run build' in frontend directory."}

if __name__ == "__main__":
    import uvicorn
    # Development only (auto-reload). Production runs `uvicorn main:app` directly.
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
