
const Button = ({setUserData,index,setIndex}) => {
  return (
   <div className='flex gap-4 justify-center py-8 mt-auto'>
            <button 
            style={{opacity: index == 1? 0.6 : 1}}
            className='bg-amber-400 text-black px-6 py-2 rounded'
            onClick={() =>{
               if(index > 1) {
                setIndex(index-1);
                setUserData([]) ;
              } ;
            }}
            > 
            prev</button>
            <h3 className="text-white pt-2">page{index}</h3>
            <button 
            className='bg-amber-400 text-black px-6 py-2 rounded'
             onClick={() =>{
               setIndex(index+1) ;
               setUserData([]) ;
            }}
            >
            next</button>
      </div>

  )
}

export default Button