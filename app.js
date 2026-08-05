const myexpress = require("./MyExpress");
const app = myexpress();

//middle ware stack
app.use((req, res, next) => {
  console.log("hello middle ware 1");
  console.log(req.url);
  next();
});
app.use((req, res, next) => {
  console.log("hello middle ware 2");
  next();
});
app.use((req, res, next) => {
  console.log("hello middle ware 3");
  next();
});

//speacial middle ware for only path /api/booking and cooking
app.use("/api/booking", (req, res, next) => {
  console.log("yep its working  booking");
  next();
});
app.use("/api/Cooking", (req, res, next) => {
  console.log("yep its working for cooking ");
  next();
});

//get request endpoints
app.get("/api/", (req, res) => {
  console.log("home page now ");
  res.status(202).send(`<h1>Home Page</h1>`);
});
app.get("/api/about", (req, res) => {
  res.status(200).send(`<h1>About Page</h1>`);
});
app.get("/api/booking", (req, res) => {
  res.status(200).send(`<h1>Booking Page</h1>`);
});
app.get("/api/cooking", (req, res) => {
  res.status(200).send(`<h1>Cooking Page</h1>`);
});

//sever started
app.listen(3000, () => {
  console.log("server started");
  //   console.log("lo")
});
