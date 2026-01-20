const express = require("express");
const mongoose = require("mongoose");
const user = require("./models/user-model");

const app = express();

const connectdb = async () => {
  try {
    let res = await mongoose.connect("mongodb://0.0.0.0/cat");
    if (res) {
      console.log("mongoose connected");
    }
  } catch (err) {
    console.log("connection failed");
  }
};

connectdb();

app.get("/user", async (req, res) => {
  let newUser = await user.create({
    name: "Pragati",
    age: 20,
  });

  res.send(newUser);
});

app.listen(3000, () => {
  console.log("server running on port 3000");
});
