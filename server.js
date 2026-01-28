const express = require("express");
const tasksRoutes = require("./src/routes/taskRoutes");
const usersRoutes = require("./src/routes/userRoutes");
const connectDB = require("./src/config/db");
const path = require("path");
const dotenv = require("dotenv");
dotenv.config();
const app = express();
// middlewares
app.use(express.json());
// Parse form-urlencoded (form HTML)
app.use(express.urlencoded({ extended: true }));
// Set EJS as the template engine and views directory
const handlebars = require("express-handlebars");

// Set Handlebars as the template engine
app.engine(
  "handlebars",
  handlebars.engine({
    defaultLayout: "index",
    layoutsDir: path.join(__dirname, "src", "views", "layouts"),
    partialsDir: path.join(__dirname, "src", "views", "partials"),
    helpers: {
      capitalize: (text) => text.toUpperCase(),
      formatDate: (date) => {
        if (!date) return "";
        return new Date(date).toString();
      },
    },
  })
);
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "src", "views"));
// Connect to the Database
connectDB();
app.use("/api/tasks", tasksRoutes);
app.use("/api/users", usersRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
