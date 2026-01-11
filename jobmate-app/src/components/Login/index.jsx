import {useState} from 'react'
import {useNavigate, Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Login = () => {
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const navigate = useNavigate()

  const onSuccessSubmit = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 20, path: '/'})
    navigate('/')
  }

  const onSubmitUserDetails = async event => {
    event.preventDefault()

    const userDetails = {
      username: userName,
      password,
    }

    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      setErrorMsg('')
      onSuccessSubmit(data.jwt_token)
    } else if (data.status_code === 400) {
      setErrorMsg(data.error_msg)
    }
  }

  const updateUserName = event => {
    setUserName(event.target.value)
  }

  const updatePassword = event => {
    setPassword(event.target.value)
  }

  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken !== undefined) {
    return <Navigate to="/" />
  }

  return (
    <div className="loginBgContainer">
      <div className="loginCardContainer">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="websiteLogo"
        />
        <form className="formContainer" onSubmit={onSubmitUserDetails}>
          <label htmlFor="usernameInput" className="labelItem">
            User Name
          </label>
          <input
            type="text"
            id="usernameInput"
            className="inputBox"
            placeholder="Enter user name"
            onChange={updateUserName}
            value={userName}
          />
          <label htmlFor="passwordInput" className="labelItem">
            Password
          </label>
          <input
            type="password"
            id="passwordInput"
            className="inputBox"
            placeholder="Enter password"
            onChange={updatePassword}
            value={password}
          />
          <p className="errorMsg">{errorMsg}</p>
          <button type="submit" className="loginButton">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
