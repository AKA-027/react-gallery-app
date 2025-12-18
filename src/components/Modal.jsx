import React from 'react'

const Modal = ({ image, onClose }) => {
 
  if (!image) return null;

  return (
    <div
      
      className='bg-black bg-opacity-90 z-50 inset-0 fixed flex items-center justify-center'
      onClick={onClose}
    >
      <div
        className='bg-zinc-800 p-4 rounded-lg flex flex-col gap-4 max-w-4xl mx-4'
        onClick={(e) => e.stopPropagation()}
      >

        
        <img
          src={image.download_url}
          alt={image.author}
          className='max-h-[70vh] max-w-full object-contain rounded bg-black'
        />

       
        <div className='flex justify-between items-center w-full mt-2'>
          
          
          <h2 className='font-bold text-xl text-white'>
            {image.author}
          </h2>

          
          <div className='flex gap-3'>
            
            <a
              className='bg-blue-600 px-4 py-2 rounded text-white font-bold hover:bg-blue-500 transition'
              target='_blank'
              rel="noopener noreferrer"
              href={image.url}
            >
              Source
            </a>

            <button
              className='bg-red-500 hover:bg-red-600 rounded px-4 py-2 text-white font-bold transition'
              onClick={onClose}
            >
              Close
            </button>
            
          </div>
        </div>

      </div>
    </div>
  )
}

export default Modal ;