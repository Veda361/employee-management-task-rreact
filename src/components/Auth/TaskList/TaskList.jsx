import React from 'react'

const TaskList = ({data}) => {
    return (
        <div id='tasklist' className='h-[55%] overflow-x-auto text-white w-full py-5  mt-10 flex iems-center justify-start gap-5 flex-nowrap'>
            <div className='flex-shrink-0 h-full w-[300px] p-5  bg-red-400 rounded-xl '>
                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>High</h3>
                    <h4 className='text-sm'>20 feb 2024</h4>
                </div>
                <h2 className='mt-5 text-2xl font-semibold'>Make a youtube video</h2>
                <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit deserunt blanditiis excepturi similique, reiciendis eum quia soluta veniam autem tempore officia debitis repudiandae exercitationem asperiores quibusdam minima ipsa, amet magni</p>
            </div>
            <div className='flex-shrink-0 h-full w-[300px] p-5  bg-green-400 rounded-xl '>
                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>High</h3>
                    <h4 className='text-sm'>20 feb 2024</h4>
                </div>
                <h2 className='mt-5 text-2xl font-semibold'>Make a youtube video</h2>
                <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit deserunt blanditiis excepturi similique, reiciendis eum quia soluta veniam autem tempore officia debitis repudiandae exercitationem asperiores quibusdam minima ipsa, amet magni</p>
            </div>
            <div className='flex-shrink-0 h-full w-[300px] p-5  bg-blue-400 rounded-xl '>
                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>High</h3>
                    <h4 className='text-sm'>20 feb 2024</h4>
                </div>
                <h2 className='mt-5 text-2xl font-semibold'>Make a youtube video</h2>
                <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit deserunt blanditiis excepturi similique, reiciendis eum quia soluta veniam autem tempore officia debitis repudiandae exercitationem asperiores quibusdam minima ipsa, amet magni</p>
            </div>
            <div className='flex-shrink-0 h-full w-[300px] p-5  bg-yellow-400 rounded-xl '>
                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>High</h3>
                    <h4 className='text-sm'>20 feb 2024</h4>
                </div>
                <h2 className='mt-5 text-2xl font-semibold'>Make a youtube video</h2>
                <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit deserunt blanditiis excepturi similique, reiciendis eum quia soluta veniam autem tempore officia debitis repudiandae exercitationem asperiores quibusdam minima ipsa, amet magni</p>
            </div>
            <div className='flex-shrink-0 h-full w-[300px] p-5  bg-red-400 rounded-xl '>
                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>High</h3>
                    <h4 className='text-sm'>20 feb 2024</h4>
                </div>
                <h2 className='mt-5 text-2xl font-semibold'>Make a youtube video</h2>
                <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit deserunt blanditiis excepturi similique, reiciendis eum quia soluta veniam autem tempore officia debitis repudiandae exercitationem asperiores quibusdam minima ipsa, amet magni</p>
            </div>
        </div>
    )
}

export default TaskList