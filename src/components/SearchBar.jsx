import React from 'react'

const SearchBar = ({ search , setSearch}) => {

 





  return (
    <div className='flex gap-1.5 justify-center pt-3'>
       <input 
       className='bg-gray-700 text-gray-200 rounded px-2 w-md outline-none focus:ring-2 focus:ring-amber-300'
       type="text"
       placeholder='search by author'
       value={search}
       onChange={ (e) => setSearch(e.target.value)}
       />  
       {
        search.length > 0 ? (
        <button 
        className='bg-red-500 hover:bg-red-600 transition px-4 py-2 rounded font-bold text-white cursor-pointer'

        onClick={ () => {setSearch("")}}
        >
        Clear</button>
          
        ) : (
       <button className='bg-amber-300 hover:bg-amber-400 transition px-4 py-2 rounded font-bold text-black oppacity-50 cursor-not-allowed'>Search</button>
          
        )

       }
    </div>
  )
}

export default SearchBar   