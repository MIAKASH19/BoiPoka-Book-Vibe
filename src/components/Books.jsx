import React from 'react'
import BookCard from './BookCard'

const Books = ({data}) => {
    console.log(data, "data")
  return (
    <div>
        <h1 className='text-center text-6xl'>Books</h1>
        <div className='grid grid-cols-3 gap-5 mx-auto  items-center justify-self-center px-15 p-10 pb-32'>
            {data.map((singlebook, index)=>(
                <BookCard key={index} singlebook={singlebook}/>
            ))}
        </div>
    </div>
  )
}

export default Books