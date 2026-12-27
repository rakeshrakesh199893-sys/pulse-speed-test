# Pulse

[Open Pulse](https://pulse-speed-7q3nk.fitmaxim256.chatgpt.site)

Pulse measures download, upload, HTTP round-trip latency and jitter between the browser and the host. Results stay in browser storage. Each run transfers up to 96 MiB of test data.

## Local development

Use Node.js 22 or newer. Run `npm run build` and then `npm run dev`. Open http://localhost:5173 and rebuild and restart after editing. A local run measures loopback speed. To measure internet throughput use the hosted site.

Run `npm test` to check the four-stream calculation against simulated links at 5, 30, 100 and 300 Mbps.

## Deployment

The build embeds index.html into dist/server/index.js, a Worker module. Serve the module at the root so /probe can handle both GET and POST requests. Static hosting alone cannot run the test. The live deployment is managed separately from GitHub.
