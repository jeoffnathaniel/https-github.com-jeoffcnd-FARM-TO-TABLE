import React from 'react'
import { useState } from 'react'
import Header from './components/Header'
import AddProduct from './pages/Admin/AddProduct'

function App() {
  return (
    <div>
      <Header />
      {/* Other components/pages go here */}
      <AddProduct />
    </div>
  )
}

export default App;
