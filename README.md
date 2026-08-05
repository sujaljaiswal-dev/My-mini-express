# My Mini Express

A tiny Express-like HTTP framework built with Node.js core modules.

I built this project to learn how Express works behind the scenes.

This is not a full Express replacement. It is a learning project that recreates a few core ideas.

## Change log

- 2026-07-05: initial mini framework setup with `CreateApp()`, `app.get(path, handler)`, `app.listen()`, route matching, and `404 not found`
- 2026-07-07: added `res.status(code)` for setting HTTP status codes
- 2026-07-07: added `res.send(data)` for sending response data
- 2026-07-10: added `app.use(middleware)` for request middleware
- 2026-07-10: added `next()` to move from middleware into route handling
- 2026-08-05: added path-based middleware support with `app.use(path, middleware)` so middleware can run only for specific routes

## What it does

- Creates an app with `myexpress()`
- Supports `app.use(middleware)` for global middleware functions
- Supports `app.use(path, middleware)` for path-specific middleware
- Supports `app.get(path, handler)` for basic routing
- Adds `res.status(code)` to set HTTP status codes
- Adds `res.send(data)` to send response data
- Supports `app.listen(port, callback)` to start a server
- Returns a simple `404 not found` response when no route matches

## How it works

- `CreateApp()` stores routes in an in-memory array
- `CreateApp()` also stores middleware functions in a separate array
- `app` is a request handler passed to `http.createServer`
- Each request runs middleware in order before route matching
- Middleware can be global or limited to a specific path using `app.use(path, middleware)`
- `next()` continues through the middleware chain until routes are handled
- Every request loops over registered routes and matches `method + path`
- If a route matches, your handler runs with enhanced `req` and `res`
- If nothing matches, the framework responds with `404 not found`

## Example routes

The included `app.js` file starts a server on port `3000` with these routes:

- `GET /api/` -> status `202` and `Home Page`
- `GET /api/about` -> status `200` and `About Page`
- `GET /api/booking` -> status `200` and `Booking Page`
- `GET /api/cooking` -> status `200` and `Cooking Page`

The app also runs global middleware and path-specific middleware before reaching a route.

Example handler style:

```js
app.get("/api/", (req, res) => {
  res.status(202).send("<h1>Home Page</h1>");
});
```

Example middleware style:

```js
app.use((req, res, next) => {
  console.log(req.url);
  next();
});

app.use("/api/booking", (req, res, next) => {
  console.log("booking middleware");
  next();
});
```

## Run it

Make sure Node.js is installed, then run:

```bash
node app.js
```

Open `http://localhost:3000` in your browser.

## Learning goals

- Understand route registration and route matching
- See how middleware-like response helpers can be attached
- Learn how `http.createServer` powers higher-level frameworks

## Project files

- `app.js` - Example app that uses the mini framework
- `MyExpress.js` - The custom framework implementation
