// controllers/userController.js

export const getAllUsers = (req, res) => {
  res.status(200).json({
    status: "success",
    message: "List of all users",
    data: [],
  });
};
