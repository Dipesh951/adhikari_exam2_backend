const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const contactsRoute = require("./routes/contacts");

const app = express();
app.use(cors());
app.use(express.json());


mongoose
  .connect(
    "mongodb+srv://adhikari:12345@cluster0.e8l0wbx.mongodb.net/contactsDB?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

app.use("/contacts", contactsRoute);

app.listen(8081, () => console.log("Server running on port 8081"));
