const router = require("express").Router();
const postsController = require("../controllers/postsController");
const requireUser = require("../middleware/requireUser");

router.get("/all", requireUser, postsController.getAllPostsController);

module.exports = router;
