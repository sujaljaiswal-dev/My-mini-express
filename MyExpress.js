const http = require('http')
function CreateApp() {
    const routes = [];
    function app(req, res) {

        res.status = function (code) {
            res.statusCode = code
            return res;
        }
        res.send = function (data) {
            res.end(data)
            return res
        }
        for (const route of routes) {
            if (req.method === route.method && req.url === route.path) {
                return route.handler(req, res);
            }
        }
        res.end('404 not found')
    }
    app.get = function (path, handler) {
        routes.push({
            method: 'GET',
            path,
            handler
        })
    }

    app.listen = function () {
        const server = http.createServer(this);
        return server.listen.apply(server, arguments)
    }
    return app;
}
module.exports = CreateApp