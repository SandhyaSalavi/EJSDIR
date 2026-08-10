const express = require("express");
const path = require("path");   // Import the path module

const app = express();

const port = 8080;


app.use(express.static(path.join(__dirname,"/public/js")));
app.use(express.static(path.join(__dirname,"/public/css")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
    res.render("home");
});

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});

app.get("/ig/:username", (req, res) => {
    let { username } = req.params;

   const instadata = require("./data.json");

    const data = instadata[username];

    console.log(data);

    res.render("instagram", { data });
});