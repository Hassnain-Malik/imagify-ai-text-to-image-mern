
import { createContext, useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

export const AppContext = createContext()

const AppContextProvider = (props) => {
  const [user, setUser] = useState(null)
  const [showLogin, setShowLogin] = useState(false)
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [credit, setCredit] = useState(0)

  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000'
  const navigate = useNavigate()

  const loadCreditsData = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + '/api/user/credits',
        { headers: { token } }
      )

      if (data.success) {
        setCredit(data.credits)
        setUser(data.user)
      } else {
        logout()
      }
    } catch (error) {
      console.log(error)
      toast.error(
        error.response?.data?.message ||
        'Cannot reach the server. Is the backend running?'
      )
    }
  }

  // Deduct one credit after successful image generation.
  const deductCredits = async () => {
    if (!token) {
      toast.error('Please login first')
      return false
    }

    if (credit < 1) {
      toast.error('Insufficient credits. Please get more credits.')
      return false
    }

    try {
      const { data } = await axios.post(
        backendUrl + '/api/user/deduct',
        {},
        { headers: { token } }
      )

      if (data.success) {
        setCredit(data.credits)
        toast.success('1 credit deducted successfully')
        return true
      }

      if (data.credits !== undefined) {
        setCredit(data.credits)
      }

      toast.error(data.message || 'Credit deduction failed')
      return false
    } catch (error) {
      console.log(error)
      toast.error(
        error.response?.data?.message || 'Unable to deduct credits'
      )
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken('')
    setUser(null)
    setCredit(0)
    navigate('/')
  }

  useEffect(() => {
    if (token) {
      loadCreditsData()
    } else {
      setUser(null)
      setCredit(0)
    }
  }, [token])

  const value = {
    user,
    setUser,
    showLogin,
    setShowLogin,
    backendUrl,
    token,
    setToken,
    credit,
    setCredit,
    loadCreditsData,
    deductCredits,
    logout,
  }

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  )
}

export default AppContextProvider
