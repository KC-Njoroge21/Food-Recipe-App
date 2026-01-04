import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
       <h1>Food Recipe</h1>
       <form action="">
        <input type="text" />
       </form>
       <ul>
        <li>
          <Link></Link>
        </li>
        <li>
          <Link></Link>
        </li>
       </ul>
    </nav>
  )
}

export default Navbar