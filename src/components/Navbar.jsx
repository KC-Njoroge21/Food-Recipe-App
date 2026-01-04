import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { GlobalContext } from '../context/Context'

const Navbar = () => {

  const {recipeInput, setRecipeInput, handleSubmit} = useContext(GlobalContext)
 

  return (
    <nav className='flex flex-col justify-between gap-4 p-4 lg:flex-row items-center h-fit shadow-md'>
       <h1 className='text-3xl lg:text-4xl text-center'>Food Recipe</h1>
       <form className='' action="" onSubmit={handleSubmit}>
        <input className='border p-2 border-gray-300 w-75 rounded-md outline-0' type="text" placeholder='e.g. chicken' value={recipeInput} onChange={(e) => {setRecipeInput(e.target.value)}} />
       </form>
       <ul className='flex justify-center gap-4'>
        <li className='text-[18px]'>
          <Link to={'/'}>Home</Link>
        </li>
        <li className='text-[18px]'>
          <Link to={'/favorites'}>Favorites</Link>
        </li>
       </ul>
    </nav>
  )
}

export default Navbar