import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import 'core-js'

import App from './App'
import store from './store'
import './index.css'
import NavBar from './src/components/NavBar'


createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <NavBar />
    <App />
  </Provider>,
)
