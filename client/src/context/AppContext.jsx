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

  // Ask the backend for the logged-in user's name and credit balance
  const loadCreditsData = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/user/credits', { headers: { token } })
      if (data.success) {
        setCredit(data.credits)
        setUser(data.user)
      } else {
        // token is missing/expired/invalid -> clear it
        logout()
      }
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || 'Cannot reach the server. Is the backend running?')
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
    logout,
  }

  return <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
}

export default AppContextProvider
