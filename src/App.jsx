import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Favorites from './pages/Favorites'
import Details from './pages/Details'
import Navbar from './components/Navbar'


const App = () => {
  return (
    <div>
      <Navbar />
      <Routes >
        <Route path='/' element={<Home />}  />
        <Route path='/favorites' element={< Favorites/>}  />
        <Route path='/recipe-item/:id' element={< Details />}  />
        
      </Routes>
    </div>
  )
}

export default App