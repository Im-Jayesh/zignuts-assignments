const express = require("express");
const path = require("path");
const db = require("./models");

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files
app.use(express.static(path.join(__dirname, "public")));

// EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes
app.use("/courses", require("./routes/courses.route"));
app.use("/user", require("./routes/user.route"));

// Home
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/createCourse", (req, res) => {
    res.render("createCourse");
})

// DB Sync
db.sequelize.sync()
  .then(() => {
    console.log("DB connected");
    app.listen(3000, () =>
      console.log("Server running on http://localhost:3000")
    );
  })
  .catch(console.error);
