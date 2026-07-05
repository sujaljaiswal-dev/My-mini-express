const myexpress = require('./MyExpress')
const app = myexpress()
app.get('/', (req, res) => {
    res.end(`<h1>Home Page</h1>`)
})
app.get('/about', (req, res) => {
    res.end(`<h1>About Page</h1>`)
})
app.listen(3000, () => {
    console.log('server started')
})