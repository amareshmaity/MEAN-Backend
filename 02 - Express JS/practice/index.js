const express = require("express");
const users = require("./users.json");

const app = express();

// middleware for url parsing
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.send("Hello this is from express js home page");
});

app.post("/user/:id", (req, res) => {
  const id = Number(req.params.id);
  //   console.log(users);
  //   console.log(id);
//   console.log(req.body);
  const user = users.find((user) => user.id == id);
  console.log(user);
  if (!user) {
    users.push({
      ...req.body,
    });
    message = "user created successfully";
    console.log(message)
    console.log(users);
  } else {
    message = `user ${id} already exist`;
  }
  res.status(201).json({ message: message });
});

app.listen(3000, (error) => {
  if (error) throw error;
  console.log("Server listening on port 3000");
});
