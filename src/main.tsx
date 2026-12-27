import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'

import { App } from './App.tsx'
import { CartProvider } from './store/cart.tsx'
import '@fontsource-variable/nunito-sans/index.css'
import '@fontsource-variable/plus-jakarta-sans/index.css'
import './styles/index.css'
import './styles/animations.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </HashRouter>
  </React.StrictMode>,
)
