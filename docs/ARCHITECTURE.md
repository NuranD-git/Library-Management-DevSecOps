# Architecture

The academic design uses React, Express and MongoDB. The portfolio configuration places Nginx in front of the API, using same-origin /api requests. Only the frontend is published, on host loopback port 3000. Backend and MongoDB are not published. MongoDB resides on a separate internal network; the backend joins both application and data networks.

```mermaid
flowchart LR
 Browser -->|Localhost 3000| Nginx
 Nginx -->|Internal API| Express
 Express -->|Internal data network| MongoDB
```

The application issues short-lived signed JWTs and reloads the account from the database for authorization. The browser stores its login state locally, which retains an XSS/token theft risk. Database authentication, TLS, rate limits, auditing, startup ordering, and actual network isolation require further review. The architecture is configured, not yet runtime-verified.
