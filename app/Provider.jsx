import React from 'react'
import AppContextProvider from './(context)/AppContext'
import { CartProvider } from './(context)/CartContext'
import Header from './(components)/Header'

const Provider = ({children}) => {
  return (
    <AppContextProvider>
      <CartProvider>
        <Header/>
        {children}
      </CartProvider>
    </AppContextProvider>
  )
}

export default Provider
