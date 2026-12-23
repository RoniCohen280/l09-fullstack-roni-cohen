# Casa di Roni

Lecture 09 · Servers, Tunnels and Full-Stack Development

[Restaurant website](https://withered-paper-ee36.ronicohen280.workers.dev)

[Chef Worker](https://chef-kitchen-roni.ronicohen280.workers.dev)

Selecting a dish sends its ID to the Worker. Try [dish 1](https://chef-kitchen-roni.ronicohen280.workers.dev/?dish=1) for a JSON response. The bare Worker URL has no dish ID and returns 404 by design.

## Local tunnel

The tunnel demonstration encountered a DNS resolution problem. Access through the public tunnel hostname could not be confirmed. The exact DNS error and root cause are unverified. The local demo is in local/hello.html.

See [the request flow](diagram.md).
