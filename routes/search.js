const express = require("express");
const router = express.Router();
const searchController = require("../controllers/searchController");

router.get("/", searchController.getSearch);
router.post("/", searchController.postSearch);

module.exports = router;
