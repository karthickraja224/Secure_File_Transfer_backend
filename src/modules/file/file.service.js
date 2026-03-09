const File = require("./file.model");

exports.uploadFile = async (fileData, userId) => {

  const file = await File.create({
    filename: fileData.filename,
    path: fileData.path,
    uploadedBy: userId
  });

  return file;
};

exports.getAllFiles = async () => {

  const files = await File.find().populate("uploadedBy", "name email");

  return files;
};