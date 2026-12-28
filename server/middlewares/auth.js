import jwt from 'jsonwebtoken'

// Reads the JWT from the "token" header and adds userId to req.body
const userAuth = async (req, res, next) => {
  const { token } = req.headers

  if (!token) {
    return res.json({ success: false, message: 'Not Authorized. Login Again' })
  }

  try {
    const tokenDecode = jwt.verify(token, process.env.JWT_SECRET)

    if (tokenDecode.id) {
      req.body = req.body || {}
      req.body.userId = tokenDecode.id
    } else {
      return res.json({ success: false, message: 'Not Authorized. Login Again' })
    }

    next()
  } catch (error) {
    res.json({ success: false, message: 'Not Authorized. Login Again' })
  }
}

export default userAuth
