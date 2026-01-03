
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const authRoutes = require('./src/routes/authRoutes')
const imageRoutes = require('./src/routes/imageRoutes')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/images', imageRoutes)

mongoose.connect(process.env.MONGO_URI).then(()=>console.log('DB connected'))

app.listen(5000, ()=>console.log('Server running'))
