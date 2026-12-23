# Casa di Roni

After configuring WORKER_URL, the phone's browser requests each answer directly from the Worker.

```mermaid
sequenceDiagram
    participant P as Phone browser
    participant S as Static website
    participant W as Cloudflare Worker
    P->>S: GET /index.html
    S-->>P: Hebrew HTML with CSS, SVG and JavaScript
    P->>P: Tap a dish button
    alt WORKER_URL is empty
        P->>P: Show configuration message
    else Worker configured
        P->>P: Show loading state
        P->>W: GET /?dish=1 (or 2 or 3)
        alt Known dish
            W-->>P: 200 JSON (dish, nuts, answer)
            P->>P: Display chef's answer
        else Unknown dish
            W-->>P: 404 JSON (error)
            P->>P: Display Hebrew error
        end
    end
```
