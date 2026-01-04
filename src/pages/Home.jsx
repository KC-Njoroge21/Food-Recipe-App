import React, { useContext } from 'react'
import { GlobalContext } from '../context/Context'
import RecipeItem from './RecipeItem'

const Home = () => {

  const {recipeList, loading, recipeInput} = useContext(GlobalContext)

  if (loading) {
    return (
      <div>
        Loading...
      </div>
    )
  }



  return (
    <div className='flex flex-wrap gap-8 justify-center'>
      {
        recipeList.length <= 0 ? <div>
          No Items Yet
        </div> : recipeList.map((recipe, index) => {
          return (
            <RecipeItem key={index} recipe={recipe}/>
          )
        })
      }
    </div>
  )
}

export default Home