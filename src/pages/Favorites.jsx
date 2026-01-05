import React from 'react'
import { GlobalContext } from '../context/Context'
import { Link } from 'react-router-dom'

const Favorites = () => {

  const { favorites } = React.useContext(GlobalContext)

  return (
     <div  className='flex flex-wrap gap-8 justify-center'>
      {
        favorites.length <= 0 ? <div className='text-center text-2xl mt-10'>No Favorite Items Yet</div> : favorites.map((item, index) => {
          return (
             <div key={index} className="w-70 p-4 shadow-lg rounded-lg flex flex-col gap-3">
                  <div className="w-full h-50 rounded-lg overflow-hidden ">
                    <img className="object-cover w-full h-full" src={item.image_url} alt="" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h2 className="text-[25px] truncate font-semibold tracking-wide">
                      {item.title}
                    </h2>
                    <h2 className="text-[18px] italic font-light">
                      {item.publisher}
                    </h2>
                  </div>
                  <button className="p-2 bg-black text-white rounded-md font-semibold tracking-wide cursor-pointer">
                    <Link to={`/recipe-item/${item.recipe_id}`}>
                      RECIPE DETAILS
                    </Link>
                  </button>
                </div>
          )
        })
      }
     </div>
  )
}

export default Favorites