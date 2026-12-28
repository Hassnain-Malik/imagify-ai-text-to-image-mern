
import userModel from '../models/userModel.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Missing Details'
      })
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters'
      })
    }

    const cleanEmail = email.trim().toLowerCase()
    const existingUser = await userModel.findOne({ email: cleanEmail })

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User already exists'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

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

    return res.json({
      success: true,
      token,
      user: { name: user.name }
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Missing Details'
      })
    }

    const user = await userModel.findOne({
      email: email.trim().toLowerCase()
    })

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User does not exist'
      })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET
    )

    return res.json({
      success: true,
      token,
      user: { name: user.name }
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

const userCredits = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    if (user.creditBalance == null) {
      user.creditBalance = 5
      await user.save()
    }

    return res.json({
      success: true,
      credits: user.creditBalance,
      user: { name: user.name }
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

// Deduct one credit after successful image generation.
const deductCredits = async (req, res) => {
  try {
    const userId = req.userId

    // Initialize old accounts without a creditBalance.
    await userModel.updateOne(
      {
        _id: userId,
        creditBalance: { $exists: false }
      },
      {
        $set: { creditBalance: 5 }
      }
    )

    // Atomic deduction: balance cannot become negative.
    const user = await userModel.findOneAndUpdate(
      {
        _id: userId,
        creditBalance: { $gte: 1 }
      },
      {
        $inc: { creditBalance: -1 }
      },
      {
        new: true
      }
    )

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient credits',
        credits: 0
      })
    }

    return res.json({
      success: true,
      message: 'One credit deducted successfully',
      credits: user.creditBalance
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export {
  registerUser,
  loginUser,
  userCredits,
  deductCredits
}
