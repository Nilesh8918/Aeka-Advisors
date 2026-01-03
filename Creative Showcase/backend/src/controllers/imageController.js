
const cloudinary = require('../config/cloudinary')
const Image = require('../models/Image')

exports.upload = async (req,res) => {
  const result = await cloudinary.uploader.upload(req.file.path)
  const img = await Image.create({ url:result.secure_url, username:req.body.username })
  res.json(img)
}

exports.byUsername = async (req,res) => {
  const imgs = await Image.find({ username:req.params.username })
  res.json(imgs)
}
