import React, { useContext, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { GlobalContext } from '../context/Context'

const Details = () => {

  const { id } = useParams()
 
  const { detailsItem, setDetailsItem, getFavoriteItem } = useContext(GlobalContext)

  const fetchDetails = async () => {
    try {
      const response = await fetch(`https://forkify-api.herokuapp.com/api/get?rId=${id}`)
      const data = await response.json()
      setDetailsItem(data.recipe)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchDetails()
  }, [id]) 

  console.log(detailsItem)



  return (
    <div className='flex justify-center items-center py-8'>
   {
    detailsItem === null ? null :   <div className='w-[60%] shadow-lg rounded-lg flex p-4 gap-6'>
       <div className='w-[60%] h-125 overflow-hidden rounded-lg'>
        <img className='w-full h-full object-cover' src={detailsItem.image_url} alt={detailsItem.title} />
      </div>
       <div className='flex flex-col justify-center gap-4'>
        <h2 className='text-3xl font-semibold tracking-wide'>{detailsItem.title}</h2>
        <button onClick={() => {getFavoriteItem(detailsItem)}} className='bg-black p-2 w-[50%] font-semibold cursor-pointer uppercase text-white rounded-md'>
          Add to Favorites
        </button>
        <h2 className='text-2xl'>Ingredients:</h2>
        <ul className='text-gray-500 flex flex-col gap-4'>
          {
            detailsItem.ingredients.map((item, index) => {
              return (
                <li key={index} className='text-[18px] list-disc list-inside'>{item}</li>
              )
            })
          }
        </ul>
       </div>
     </div>
   }
    </div>
  )
}

export default Details