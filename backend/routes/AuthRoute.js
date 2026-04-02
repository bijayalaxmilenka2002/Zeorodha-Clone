const { Signup, Login } = require("../controllers/AuthController");
const router = require("express").Router();

// ✅ Signup Route
router.post("/signup", Signup);


module.exports = router;