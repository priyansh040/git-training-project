
export const getAllUsers = (req, res) => {
  console.log("Fetching all users...");
  res.status(200).json({
    status: "success",
    results: 2,
    data: {
      users: ["John", "Jane"],
    },
  });
};

