import React from 'react'

const TaskListNumber = ({ data }) => {
  if (!data || !data.taskCount) {
    // Optionally show a loading spinner or just return null
    return <div className="text-white">Loading task data...</div>;
  }

  const taskCounts = data.taskCount;

  return (
    <div className='flex screen mt-10 justify-between gap-5 text-white'>
      <div className='h-40 w-[45%] bg-red-400 rounded-xl px-9 py-6'>
        <h2 className='text-2xl font-semibold'>{taskCounts.newTask ?? 0}</h2>
        <h3 className='text-xl font-medium'>New Task</h3>
      </div>
      <div className='h-40 w-[45%] bg-blue-400 rounded-xl px-9 py-6'>
        <h2 className='text-2xl font-semibold'>{taskCounts.completed ?? 0}</h2>
        <h3 className='text-xl font-medium'>Completed Task</h3>
      </div>
      <div className='h-40 w-[45%] bg-green-400 rounded-xl px-9 py-6'>
        <h2 className='text-2xl font-semibold'>{taskCounts.active ?? 0}</h2>
        <h3 className='text-xl font-medium'>Accepted Task Task</h3>
      </div>
      <div className='h-40 w-[45%] bg-yellow-400 rounded-xl px-9 py-6'>
        <h2 className='text-2xl font-semibold'>{taskCounts.filed ?? 0}</h2>
        <h3 className='text-xl font-medium'>Failed Task</h3>
      </div>
    </div>
  )
}

export default TaskListNumber