#!/usr/bin/env python3
"""
SR KING Official Portfolio Server (https://srkings.in)
- Zero external dependencies (Python 3.11 stdlib only)
- Auto-redirects 0.0.0.0 -> 127.0.0.1 so Chrome Secure Context / ES Modules always work locally
- Server-side per-route SEO meta tags (title, description, canonical, Open Graph)
- Strict static path traversal protection + security headers + CSP + HEAD support
- Read-only filesystem safe (Hostless.cloud compatible)
"""

import json
import mimetypes
import os
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

HOST = os.environ.get("HOST", "0.0.0.0")
PORT = int(os.environ.get("PORT", "8080"))
BASE_URL = "https://srkings.in"
PUBLIC_DIR = os.path.realpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "public"))

mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("application/javascript", ".mjs")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("image/webp", ".webp")

ROUTE_META = {
    "/": {
        "title": "SR KING | Independent Developer, Payment Infrastructure & Automation",
        "description": "Explore SR KING's independent projects across UPI payment infrastructure, Android voice systems, Telegram automation, and private digital utilities.",
    },
    "/projects": {
        "title": "Projects | SR KING Portfolio",
        "description": "Flagship payment infrastructure, Android voice assistant, private web tools, Telegram & Discord automation systems, and Android applications by SR KING.",
    },
    "/projects/fampay-gateway": {
        "title": "SR KING FamPay Gateway | Payment Infrastructure",
        "description": "Independent direct peer-to-peer FamPay UPI payment gateway with automated order verification, 31-day locked payment links, HMAC-SHA256 webhooks, and official SDKs.",
    },
    "/projects/sr-king-agent": {
        "title": "SR KING Agent | Android Voice Assistant",
        "description": "Personal Android voice-controlled assistant activated by a 3-second power-button hold for supported phone operations.",
    },
    "/projects/private-temp-mail": {
        "title": "SR KING Private Temp Mail | Invite-Only Web Utility",
        "description": "Private, invite-only @srkings.in disposable email and automatic OTP management utility for controlled personal use.",
    },
    "/projects/automation-systems": {
        "title": "Automation & Bot Systems | SR KING",
        "description": "Independent Telegram and Discord automation systems, payment checkout workflows, and public open-source bot examples.",
    },
    "/projects/android-apps": {
        "title": "Android Applications | SR KING",
        "description": "Collection of custom Android utility applications built by SR KING including SR Booster, SR Cleaner, SR King Plays, SR Caller, SR Gallery, and Parental Control App.",
    },
    "/about": {
        "title": "About | SR KING (2022-2026 Development Journey)",
        "description": "Independent developer journey from 2022 to 2026, Smart Work Over Hard Work philosophy, AI-assisted development, and practical software building.",
    },
    "/services": {
        "title": "Services & Collaboration | SR KING",
        "description": "Practical collaboration areas: interactive web experiences, Telegram automation, UPI payment workflows, and Android utilities.",
    },
    "/contact": {
        "title": "Contact | SR KING",
        "description": "Connect with SR KING via support@srkings.in, Telegram, or verified public developer and social profiles.",
    },
    "/privacy": {
        "title": "Privacy Policy | SR KING",
        "description": "Privacy Policy for srkings.in covering zero ad tracking, static browsing, outbound platform links, and direct support communication.",
    },
}

SITEMAP_XML = (
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"  <url><loc>{BASE_URL}{'' if r == '/' else r}</loc></url>\n" for r in ROUTE_META)
    + "</urlset>\n"
).encode("utf-8")

ROBOTS_TXT = (
    "User-agent: *\n"
    "Allow: /\n\n"
    f"Sitemap: {BASE_URL}/sitemap.xml\n"
).encode("utf-8")

CSP_POLICY = (
    "default-src 'self'; "
    "script-src 'self' 'unsafe-inline'; "
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
    "font-src 'self' https://fonts.gstatic.com data:; "
    "img-src 'self' data: blob:; "
    "connect-src 'self'; "
    "frame-ancestors 'none'; "
    "base-uri 'self'; "
    "object-src 'none'"
)


def load_index_template() -> str:
    with open(os.path.join(PUBLIC_DIR, "index.html"), "r", encoding="utf-8") as f:
        return f.read()


INDEX_TEMPLATE = ""


def render_route_html(route_path: str, is_not_found: bool = False) -> bytes:
    if is_not_found:
        meta = {
            "title": "Page Not Found | SR KING",
            "description": "The requested page could not be found on srkings.in.",
        }
        canonical = BASE_URL
    else:
        meta = ROUTE_META.get(route_path, ROUTE_META["/"])
        canonical = BASE_URL if route_path == "/" else f"{BASE_URL}{route_path}"
    html = (
        INDEX_TEMPLATE
        .replace("__PAGE_TITLE__", meta["title"])
        .replace("__PAGE_DESC__", meta["description"])
        .replace("__CANONICAL_URL__", canonical)
    )
    return html.encode("utf-8")


class PortfolioHandler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        sys.stdout.write(f"[SRKingPortfolio] {self.address_string()} - {fmt % args}\n")
        sys.stdout.flush()

    def _security_headers(self, is_html: bool = False):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        if is_html:
            self.send_header("Content-Security-Policy", CSP_POLICY)

    def _send(self, status: int, ctype: str, body: bytes, head_only: bool = False, is_html: bool = False, cache: str = "no-cache"):
        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", cache)
        self._security_headers(is_html=is_html)
        self.end_headers()
        if not head_only:
            self.wfile.write(body)

    def _handle_request(self, head_only: bool = False):
        req_host = (self.headers.get("Host") or "").strip()
        if req_host.startswith("0.0.0.0"):
            port_part = req_host.split(":", 1)[1] if ":" in req_host else str(PORT)
            target = f"http://127.0.0.1:{port_part}{self.path}"
            self.send_response(302)
            self.send_header("Location", target)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return

        parsed = urlparse(self.path)
        raw_path = parsed.path or "/"
        path = raw_path.rstrip("/") or "/"

        if path == "/health":
            body = json.dumps({"ok": True, "service": "srking-portfolio", "domain": "srkings.in", "version": "12.0-editorial"}).encode("utf-8")
            self._send(200, "application/json; charset=utf-8", body, head_only=head_only)
            return

        if path == "/sitemap.xml":
            self._send(200, "application/xml; charset=utf-8", SITEMAP_XML, head_only=head_only)
            return

        if path == "/favicon.ico":
            fav_path = os.path.join(PUBLIC_DIR, "favicon.png")
            if os.path.isfile(fav_path):
                with open(fav_path, "rb") as f:
                    data = f.read()
                self._send(200, "image/png", data, head_only=head_only, cache="public, max-age=604800")
                return

        if path == "/robots.txt":
            self._send(200, "text/plain; charset=utf-8", ROBOTS_TXT, head_only=head_only)
            return

        if path != "/" and "." in os.path.basename(path):
            rel = path.lstrip("/")
            candidate = os.path.realpath(os.path.join(PUBLIC_DIR, rel))
            if (candidate == PUBLIC_DIR or candidate.startswith(PUBLIC_DIR + os.sep)) and os.path.isfile(candidate):
                ctype, _ = mimetypes.guess_type(candidate)
                if candidate.endswith(".js") or candidate.endswith(".mjs"):
                    ctype = "application/javascript; charset=utf-8"
                elif candidate.endswith(".css"):
                    ctype = "text/css; charset=utf-8"
                with open(candidate, "rb") as f:
                    data = f.read()
                cache_hdr = "public, max-age=604800, immutable" if "/vendor/" in path or "/assets/" in path else "no-cache"
                self._send(200, ctype or "application/octet-stream", data, head_only=head_only, cache=cache_hdr)
                return
            self._send(404, "text/plain; charset=utf-8", b"Not Found", head_only=head_only)
            return

        is_known = path in ROUTE_META
        body = render_route_html(path, is_not_found=not is_known)
        self._send(200 if is_known else 404, "text/html; charset=utf-8", body, head_only=head_only, is_html=True)

    def do_GET(self):
        self._handle_request(head_only=False)

    def do_HEAD(self):
        self._handle_request(head_only=True)


def main():
    global INDEX_TEMPLATE
    INDEX_TEMPLATE = load_index_template()
    server = ThreadingHTTPServer((HOST, PORT), PortfolioHandler)
    print(f"[SRKingPortfolio] Open in browser: http://127.0.0.1:{PORT}/", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
