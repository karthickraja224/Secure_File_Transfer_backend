const fileService = require("./file.service");

exports.uploadFile = async (req, res) => {
  try {

    const file = await fileService.uploadFile(req.file, req.user.id);

    res.json({
      message: "File uploaded successfully",
      file
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

exports.getFiles = async (req, res) => {

  try {

    const files = await fileService.getAllFiles();

    res.json(files);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};