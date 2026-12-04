#!/usr/bin/env python3
"""
خادم محلي لموقع WebKitty Lite 14.02.

يضبط نوع MIME الصحيح لملف الكاش (text/cache-manifest) وهو شرط أساسي
لكي يعمل التخزين الأوفلاين على متصفح PS4.

الاستخدام:
    python3 server.py            # المنفذ 8080
    python3 server.py 80         # منفذ آخر

ثم من جهاز PS4 اكتب عنوان حاسوبك، مثال:  http://192.168.1.10:8080
"""
import http.server
import socketserver
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = dict(http.server.SimpleHTTPRequestHandler.extensions_map)
    extensions_map.update({
        ".appcache": "text/cache-manifest",
        ".manifest": "text/cache-manifest",
        ".bin": "application/octet-stream",
        ".js": "application/javascript",
        ".json": "application/json",
    })

    def end_headers(self):
        # عدم تخزين صفحات HTML في كاش HTTP حتى يُحدَّث المانيفست بسهولة
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Access-Control-Allow-Origin", "*")
        super().end_headers()

    def log_message(self, fmt, *args):
        sys.stderr.write("%s - %s\n" % (self.address_string(), fmt % args))


socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print("WebKitty Lite 14.02 يعمل على المنفذ %d" % PORT)
    print("من جهاز PS4:  http://<عنوان-الحاسوب>:{%d}" % PORT)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nتم الإيقاف.")
