# My Mini Express

A tiny Express-like HTTP framework built with Node.js core modules.

I built this project to learn how Express works behind the scenes.

## What it does

- Creates an app with `myexpress()`
- Supports `app.get(path, handler)` for basic routing
- Supports `app.listen(port, callback)` to start a server
- Returns a simple `404 not found` response when no route matches

## Example routes

The included `app.js` file starts a server on port `3000` with these routes:

- `GET /` -> `Home Page`
- `GET /about` -> `About Page`

## Run it

Make sure Node.js is installed, then run:

```bash
node app.js
```

Open `http://localhost:3000` in your browser.

## Project files

- `app.js` - Example app that uses the mini framework
- `MyExpress.js` - The custom framework implementation
