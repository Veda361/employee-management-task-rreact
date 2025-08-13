import React from 'react'

const CreateTask = () => {
  return (
    <div>
                <form className='flex w-full flex-wrap bg-neutral-900 items-start justify-between py-4 mt-6'>
                    
                    {/* Left Column */}
                    <div className='w-1/2 '>
                        <div>
                            <h3 className='flex ml-3'>Task Title</h3>
                            <input
                                className='flex ml-3 rounded-[3px] w-[25rem] text-white bg-neutral-800 border-2 border-solid border-white px-2 py-1'
                                type='text'
                                placeholder='Enter task title'
                            />
                        </div>

                        <div className='mt-3'>
                            <h3 className='flex ml-3'>Date</h3>
                            <input
                                className='flex ml-3 rounded-[3px] w-[25rem] text-white bg-neutral-800 border-2 border-solid border-white px-2 py-1'
                                type='date'
                            />
                        </div>

                        <div className='mt-3'>
                            <h3 className='flex ml-3'>Assign to</h3>
                            <input
                                className='flex ml-3 rounded-[3px] w-[25rem] text-white bg-neutral-800 border-2 border-solid border-white px-2 py-1'
                                type='text'
                                placeholder='employment name'
                            />
                        </div>

                        <div className='mt-3'>
                            <h3 className='flex ml-3'>Category</h3>
                            <input
                                className='flex ml-3 rounded-[3px] w-[25rem] text-white bg-neutral-800 border-2 border-solid border-white px-2 py-1'
                                type='text'
                                placeholder='design, dev, etc'
                            />
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className='w-1/2 px-3 flex flex-col'>
                        <h3>Description</h3>
                        <textarea
                            placeholder='Enter task description'
                            className='w-full h-40 rounded-[3px] text-white bg-neutral-800 border-2 border-solid border-white px-2 py-1'
                        ></textarea>

                        <button
                            type='submit'
                            className='mt-4 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded'
                        >
                            Create Task
                        </button>
                    </div>
                </form>
            </div>
  )
}

export default CreateTask