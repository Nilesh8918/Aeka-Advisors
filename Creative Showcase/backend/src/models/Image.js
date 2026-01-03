
const mongoose = require('mongoose')
const ImageSchema = new mongoose.Schema({
  url:String,
  username:String
})
module.exports = mongoose.model('Image', ImageSchema)
