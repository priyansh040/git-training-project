import express from "express";

const app = express();
app.use(express.json());
app.use("/api/v1/users", userRoutes);
app.get("/", (req, res) => {
  res.send("Git Training Project Running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
