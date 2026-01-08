const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello, this app is running in the cloud");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT);
