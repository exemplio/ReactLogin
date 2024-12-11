import React, { Suspense, useEffect, useState } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'
import NavBar from './src/components/NavBar'
import Loading from './src/util/loading'

// Pages
const Login = React.lazy(() => import('./src/views/pages/Login'))
const Register = React.lazy(() => import('./src/views/pages/Register'))
const Page404 = React.lazy(() => import('./src/views/pages/Page404'))
const Page500 = React.lazy(() => import('./src/views/pages/Page500'))

const App = () => {
  // const { isColorModeSet, setColorMode } = useColorModes('coreui-free-react-admin-template-theme')
  const storedTheme = useSelector((state) => state.theme)
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.href.split('?')[1])
    const theme = urlParams.get('theme') && urlParams.get('theme').match(/^[A-Za-z0-9\s]+/)[0]
    try {
      if (theme) {
        setColorMode(theme)
      }
  
      // if (isColorModeSet()) {
      //   return
      // }
  
      setColorMode(storedTheme)
    } catch (error) {
      
    }

  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <HashRouter>
        {/* <Loading sw={loading}/> */}
        <NavBar />
        <Routes>
          <Route path="*" name="Login Page" element={<Login />} />
          <Route exact path="/register" name="Register Page" element={<Register />} />
          <Route exact path="/404" name="Page 404" element={<Page404 />} />
          <Route exact path="/500" name="Page 500" element={<Page500 />} />
        </Routes>
    </HashRouter>
  )
}

export default App
