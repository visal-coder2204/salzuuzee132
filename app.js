const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 3000;
const FILE_PATH = path.join(__dirname, "users.txt");
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));
app.get("/register", (req, res) => {
  res.send(`
        <h2>Register</h2>
        <form action="/register" method="POST">
            <label>Username: <input type="text" name="username" required></label><br><br>
            <label>Password: <input type="password" name="password" required></label><br><br>
            <label>Email: <input type="email" name="email" required></label><br><br>
            <label>Gender: 
                <select name="gender">
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>
            </label><br><br>
            <button type="submit">Register</button>
        </form>
    `);
});
app.post("/register", (req, res) => {
  const { username, password, email, gender } = req.body;
  const userData = JSON.stringify({ username, password, email, gender }) + "\n";
  fs.appendFile(FILE_PATH, userData, (err) => {
    if (err) {
      console.error("Failed to save data:", err);
      return res.status(500).send("Error saving registration data.");
    }
    res.send("ការចុះឈ្មោះអ្នកជោគជ័យ! សូមធ្វើការ <a href='/login'>Login</a>.");
  });
});
app.get("/login", (req, res) => {
  res.send(`
        <h1>Login</h1>
        <form action="/login" method="POST">
            <label>Username: <input type="text" name="username" required></label><br><br>
            <label>Password: <input type="password" name="password" required></label><br><br>
            <button type="submit">Login</button>
        </form>
    `);
});
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (!fs.existsSync(FILE_PATH)) {
    return res
      .status(400)
      .send("No registered users found. Please register first.");
  }
  fs.readFile(FILE_PATH, "utf8", (err, data) => {
    if (err) {
      console.error("Failed to read data:", err);
      return res.status(500).send("Error reading user data.");
    }
    const lines = data.split("\n").filter((line) => line.trim() !== "");
    let isAuthenticated = false;
    for (const line of lines) {
      try {
        const user = JSON.parse(line);
        if (user.username === username && user.password === password) {
          isAuthenticated = true;
          break;
        }
      } catch (parseErr) {
        continue;
      }
    }
    if (isAuthenticated) {
      res.send(
        `Welcome To Sabay HOST, ${username}! Login successful <br> Please click <a href="/home">Here</a> to go to the Products page.`,
      );
      // Route for Products Page
      // app.get("/home", (req, res) => {
      //   res.send(
      //     `Please click <a href="/home">here</a> to go to the Products page.`,
      //   );
      // });
    } else {
      res
        .status(401)
        .send("Invalid username or password. <a href='/login'>Try again</a>");
    }
  });
});
app.get("/home", (req, res) => {
  res.sendFile(path.join(__dirname, "home.html"));
  app.use(express.static(__dirname));
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
