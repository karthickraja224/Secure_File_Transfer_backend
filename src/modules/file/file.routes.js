const express = require("express");
const router = express.Router();
const controller = require("./file.controller");

router.post("/upload", controller.uploadFile);
router.get("/", controller.getFiles);

module.exports = router;