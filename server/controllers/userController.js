
import userModel from '../models/userModel.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.json({ success: false, message: 'Missing Details' })
    }

    if (password.length < 6) {
      return res.json({ success: false, message: 'Password must be at least 6 characters' })
    }

    const cleanEmail = email.trim().toLowerCase()
    const existingUser = await userModel.findOne({ email: cleanEmail })

    if (existingUser) {
      return res.json({ success: false, message: 'User already exists' })
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const newUser = new userModel({
      name,
      email: cleanEmail,
      password: hashedPassword
    })

    const user = await newUser.save()

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET
    )

    res.json({
      success: true,
      token,
      user: { name: user.name }
    })

  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.json({ success: false, message: 'Missing Details' })
    }

    const user = await userModel.findOne({
      email: email.trim().toLowerCase()
    })

    if (!user) {
      return res.json({ success: false, message: 'User does not exist' })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.json({ success: false, message: 'Invalid credentials' })
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET
    )

    res.json({
      success: true,
      token,
      user: { name: user.name }
    })

  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

const userCredits = async (req, res) => {
  try {
    const { userId } = req.body

    const user = await userModel.findById(userId)

    if (!user) {
      return res.json({
        success: false,
        message: 'User not found'
      })
    }

    res.json({
      success: true,
      credits: user.creditBalance,
      user: { name: user.name }
    })

  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

export { registerUser, loginUser, userCredits }
