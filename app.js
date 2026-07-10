const myexpress = require('./MyExpress')
const app = myexpress()

app.use((req, res, next) => {
    console.log('hello middle ware 1')
    console.log(req.url)
    next()
})
app.use((req, res, next) => {
    console.log('hello middle ware 2')
    next()
})
app.use((req, res, next) => {
    console.log('hello middle ware 3')
    next()
})
app.get('/', (req, res) => {
    console.log('home page now ')
    res.status(202).send(`<h1>Home Page</h1>`)
})
app.get('/about', (req, res) => {
    res.status(200).send(`<h1>About Page</h1>`)
})
app.listen(3000, () => {
    console.log('server started')
})