
const router = require('express').Router()
const multer = require('multer')
const upload = multer({ dest:'uploads/' })
const { upload:up, byUsername } = require('../controllers/imageController')

router.post('/upload', upload.single('image'), up)
router.get('/user/:username', byUsername)
module.exports = router
