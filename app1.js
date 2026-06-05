// const express = require("express");
// const fs = require("fs");
// const path = require("path");

// const app = express();
// const PORT = 3000;

// const FILE_PATH = path.join(__dirname, "users.txt");

// app.use(express.urlencoded({ extended: true }));

// // Allow CSS, JS, Images
// app.use(express.static(__dirname));

// // Register Page
// app.get("/register", (req, res) => {
//   res.send(`
//     <h2>Register</h2>
//     <form action="/register" method="POST">
//       Username: <input type="text" name="username"><br><br>
//       Password: <input type="password" name="password"><br><br>
//       Email: <input type="email" name="email"><br><br>
//       <button type="submit">Register</button>
//     </form>
//   `);
// });

// // Register Save
// app.post("/register", (req, res) => {
//   const userData = JSON.stringify(req.body) + "\n";

//   fs.appendFile(FILE_PATH, userData, (err) => {
//     if (err) return res.send("Error");

//     res.send("Registration Successful! <a href='/login'>Login</a>");
//   });
// });

// // Login Page
// app.get("/login", (req, res) => {
//   res.send(`
//     <h2>Login</h2>
//     <form action="/login" method="POST">
//       Username: <input type="text" name="username"><br><br>
//       Password: <input type="password" name="password"><br><br>
//       <button type="submit">Login</button>
//     </form>
//   `);
// });

// // Login Check
// app.post("/login", (req, res) => {
//   const { username, password } = req.body;

//   fs.readFile(FILE_PATH, "utf8", (err, data) => {
//     if (err) return res.send("No users found");

//     const users = data.split("\n").filter((line) => line);

//     let found = false;

//     for (const line of users) {
//       const user = JSON.parse(line);

//       if (user.username === username && user.password === password) {
//         found = true;
//         break;
//       }
//     }

//     if (found) {
//       res.redirect("/home");
//     } else {
//       res.send("Invalid Login");
//     }
//   });
// });

// // HOME PAGE ROUTE
// app.get("/home", (req, res) => {
//   res.sendFile(path.join(__dirname, "home.html"));
// });

// app.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });
