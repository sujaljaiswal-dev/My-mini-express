const http = require("http");
function CreateApp() {
  //storage for routes and middleware
  const routes = [];
  const middleware = [];

  function app(req, res) {
    //index for the middleware array travesring
    let index = 0;

    // modifiyed res obj to perform res.status and res.send method
    res.status = function (code) {
      res.statusCode = code;
      return res;
    };
    res.send = function (data) {
      res.end(data);
      return res;
    };

    //next function for the request and resposne cycle
    function next() {
      if (index < middleware.length) {
        if (middleware[index].path != "") {
          if (middleware[index].path === req.url) {
            return middleware[index++].middlewareHandler(req, res, next);
          } else {
            index++;
            return next();
          }
        } else {
          return middleware[index++].middlewareHandler(req, res, next);
        }
      }
      RouteHandler();
    }

    //route handling funtion
    function RouteHandler() {
      for (const route of routes) {
        if (req.method === route.method && req.url === route.path) {
          return route.handler(req, res);
        }
      }
      res.end("404 not found");
    }

    //started the cycle
    next();
  }

  //get method on app
  app.get = function (path, handler) {
    routes.push({
      method: "GET",
      path,
      handler,
    });
  };

  //listen method on app
  app.listen = function () {
    const server = http.createServer(this);
    return server.listen.apply(server, arguments);
  };

  //listen method on app
  app.use = function (path = "", middlewareHandler) {
    if (typeof path === "function") {
      middlewareHandler = path;
      path = "";
    }
    middleware.push({
      path,
      middlewareHandler,
    });
  };

  //returning app
  return app;
}

//exporting app

module.exports = CreateApp;
