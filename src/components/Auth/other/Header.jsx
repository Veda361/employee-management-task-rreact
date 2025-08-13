import React from 'react'

const Header = ({user}) => {
   // Add a fallback to avoid error
  const firstName = user?.firstName || "Guest";

  return (
    <div className='flex itms-end justify-between text-white'>
        <h1 className='text-2xl font-medium'>Hello <br /> <span className='text-3xl'>{firstName} ✌️</span> </h1>
        <button className='bg-red-600 text-sm font-medium text-white p-2 rounded-xl '>Log Out</button>
    </div>
  )
}

export default Header