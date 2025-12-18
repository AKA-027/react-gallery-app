import React from 'react'

const Card = ({elem}) => {
  return (
    <div>
        <div className=" w-full overflow-hidden shadow-lg hover:scale-105 transition duration-300 rounded-2xl object-cover transform group">
           <img className='h-44 w-52 object-cover rounded-2xl transform transition-transform duration-300 group-hover:scale-110'  src= {`${elem.download_url}`} alt={elem.author} />
        </div>
        <h3 className='text-white font-bold text-lg'>{elem.author}</h3>
                          
    </div>
  )
}

export default Card