const User = require('../models/User')
const bcrypt = require('bcryptjs')

// ================= REGISTER =================
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body

    // 1️⃣ Validation
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'All fields required' })
    }

    // 2️⃣ Check if user already exists
    const exists = await User.findOne({ email })
    if (exists) {
      return res.status(400).json({ message: 'Email already registered' })
    }

    // 3️⃣ Hash password
    const hash = await bcrypt.hash(password, 10)

    // 4️⃣ Create user
    await User.create({
      username,
      email,
      password: hash,
    })

    res.status(201).json({ message: 'Registered successfully' })
  } catch (err) {
    console.error('REGISTER ERROR 👉', err)
    res.status(500).json({ message: 'Server error' })
  }
}

// ================= LOGIN =================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'All fields required' })
    }

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' })
    }

    const ok = await bcrypt.compare(password, user.password)
    if (!ok) {
      return res.status(400).json({ message: 'Invalid email or password' })
    }

    res.json({ username: user.username })
  } catch (err) {
    console.error('LOGIN ERROR 👉', err)
    res.status(500).json({ message: 'Server error' })
  }
}
