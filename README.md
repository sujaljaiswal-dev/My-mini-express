# My Mini Express

A tiny Express-like HTTP framework built with Node.js core modules.

I built this project to learn how Express works behind the scenes.

This is not a full Express replacement. It is a learning project that recreates a few core ideas.

## Recently added

- `res.status(code)` helper for setting HTTP status codes
- `res.send(data)` helper for sending response data

## What it does

- Creates an app with `myexpress()`
- Supports `app.get(path, handler)` for basic routing
- Adds `res.status(code)` to set HTTP status codes
- Adds `res.send(data)` to send response data
- Supports `app.listen(port, callback)` to start a server
- Returns a simple `404 not found` response when no route matches

## How it works

- `CreateApp()` stores routes in an in-memory array
- `app` is a request handler passed to `http.createServer`
- Every request loops over registered routes and matches `method + path`
- If a route matches, your handler runs with enhanced `req` and `res`
- If nothing matches, the framework responds with `404 not found`

## Example routes

The included `app.js` file starts a server on port `3000` with these routes:

- `GET /` -> status `202` and `Home Page`
- `GET /about` -> status `200` and `About Page`

Example handler style:

```js
app.get('/', (req, res) => {
	res.status(202).send('<h1>Home Page</h1>')
})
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
