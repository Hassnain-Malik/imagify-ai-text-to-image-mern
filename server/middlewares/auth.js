
import jwt from 'jsonwebtoken'

const userAuth = (req, res, next) => {
  const token = req.headers.token

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not Authorized. Login Again'
    })
  }

  try {
    const tokenDecode = jwt.verify(token, process.env.JWT_SECRET)

    if (!tokenDecode.id) {
      return res.status(401).json({
        success: false,
        message: 'Invalid authentication token'
      })
    }

    req.userId = tokenDecode.id
    next()
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not Authorized. Login Again'
    })
  }
}

export default userAuth
