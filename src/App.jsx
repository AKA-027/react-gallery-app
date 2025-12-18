import axios from 'axios' ;
import { useEffect, useState } from 'react';
import Card from './components/Card';
import Button from './components/Button';
import SearchBar from './components/SearchBar';
import Modal from './components/Modal';
const App = () => {
    const [userData, setUserData] = useState([]);
    const [index , setIndex] = useState(1) ;
    const [search,setSearch] = useState("") ;
    const [selectedImage,setSelectedImage] = useState(null) ;


    // fetch data from lorem picsum free api 
 const getData = async () => {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=12`) ;
      setUserData(response.data) ;
      
   }
   useEffect(()=> {
     getData() ;
   },[index]) ;

let filteredData = userData.filter((elem) => {
      return elem.author.toLowerCase().includes(search.toLowerCase()) ;
})

let printUserData = <h3 className='text-gray-400 text-xs absolute top-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading.....</h3> ;
if(userData.length > 0){
printUserData =   filteredData.map((elem ,idx) => {
    return  <div 
       key={idx}
       onClick={()=> {setSelectedImage(elem)}}
       >
     
             <Card elem={elem}/>              
     </div>  
  })       
          
                     
}
                    
return (
    <div className='bg-zinc-900 min-h-screen w-screen'>
       <SearchBar 
       setSearch={setSearch}
       search={search}
       
       />
       <div className='flex h-[82%] flex-wrap gap-4 justify-center items-center p-8'>
        {printUserData}
        </div>
        <Button 
          userData={userData}
          setUserData={setUserData}
          index={index}
          setIndex={setIndex}
        />

        {
          selectedImage && <Modal 
          image={selectedImage}
          onClose={()=>{setSelectedImage(null)}}
        />
        }
        

</div>
  )
}

export default App  