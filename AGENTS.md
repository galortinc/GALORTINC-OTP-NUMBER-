# Architecture rules

- Serve public GET /health before the website fallback in the Vite preview middleware, returning uncached process health only; provider and database availability require separate checks. Why: the Railway website must not return HTML or claim untested integrations are healthy.
