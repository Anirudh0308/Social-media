const getAllPostsController = async (req, res) => {
  console.log(req._id);
  // return res.send("Thess are all the posts");
  return res.send(success(200, "Thess are all the posts"));
};

module.exports = {
  getAllPostsController,
};
