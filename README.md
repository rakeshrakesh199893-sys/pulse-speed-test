# Pulse

[Open Pulse](https://rakeshrakesh199893-sys.github.io/pulse-speed-test/)

Pulse measures download, upload, HTTP round-trip latency and jitter between the browser and the test server. Results stay in browser storage. Each run transfers up to 96 MiB of test data.

## Local development

Use Node.js 22 or newer. Run `npm run build` and then `npm run dev`. Open http://localhost:5173 and rebuild and restart after editing. A local run measures loopback speed. To measure internet throughput use the hosted site.

Run `npm test` to check the four-stream calculation against simulated links at 5, 30, 100 and 300 Mbps.

## GitHub Pages

Publish the root of main. The github.io version uses Cloudflare’s speed test endpoints for downloads and uploads. Cloudflare receives the browser’s IP address during tests. Measurements depend on the path to Cloudflare and may differ from an ISP plan. No results are committed to GitHub.

For self-hosting on a different domain, the build embeds index.html in dist/server/index.js. Serve that Worker at the root to handle GET and POST requests to /probe.
