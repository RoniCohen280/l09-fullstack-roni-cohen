# Casa di Roni · L09

**Roni Cohen** · Servers, Tunnels and Full-Stack Development

[Open the menu](https://withered-paper-ee36.ronicohen280.workers.dev/) · [Query the kitchen](https://chef-kitchen-roni.ronicohen280.workers.dev/?dish=1) · [Request diagram](diagram.md)

## How the menu works

The Hebrew menu in `site/index.html` lists three fictional dishes. Press **יש בזה אגוזים?** to send the dish ID to the Cloudflare Worker in `worker/worker.js`. The browser displays the Hebrew answer beside the selected dish. The recipes are examples for this exercise.

| ID | Dish | nuts |
|---|---|---|
| 1 | Walnut ravioli | true |
| 2 | Pasta in tomato sauce | false |
| 3 | Pistachio tiramisu | true |

All three requests returned HTTP 200 during testing. I opened the menu over 4G and checked that the tiramisu button displayed the pistachio answer.

## Screenshots

### Menu over 4G

<img src="screens/01-mobile.webp" width="320" alt="Casa di Roni menu open over 4G">

### Worker response for dish 1

![The Worker returned walnut ravioli and nuts true](screens/02-worker.webp)

## Tunnel

On 23 December 2026 at 17:03 Israel time, Cloudflare issued `https://upc-pay-copyrighted-trip.trycloudflare.com/hello.html` for a temporary test. The local page returned HTTP 200 on port 8080. The first network timed out on port 7844. Switching to a phone hotspot allowed cloudflared to register a connection. Public DNS still returned NXDOMAIN. I could not verify the page through the tunnel or demonstrate that it disappeared after shutdown.

To repeat the test, serve only the local folder from the project root:

```powershell
uv run --no-project python -m http.server 8080 --bind 127.0.0.1 --directory local
```

In another terminal run `cloudflared tunnel --url http://127.0.0.1:8080`. Append `/hello.html` to the new URL. Stop the tunnel with Ctrl+C and refresh that URL.

I would never expose my home folder because it may contain private documents and credentials.

[AI usage](ai-usage.md)
