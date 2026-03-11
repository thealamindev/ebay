require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
require("dotenv").config({ quiet: true });
const express = require("express");
var cors = require("cors");
const session = require("express-session");
const dbConnection = require("./database/dbConnection");
const path = require("node:path");
const route = require("./route");

const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());

app.use(
  session({
    secret: "mern2407",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },
  }),
);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(route);

dbConnection().then(() => {
  app.listen(port, () => {
    console.log(`App listening on port ${port}`);
  });
});
