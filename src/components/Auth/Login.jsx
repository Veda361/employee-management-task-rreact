import React from 'react'
import { useState } from 'react';
const Login = ({handleLogin}) => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);
    
    setEmail('');
    setPassword('');

  }

  return (
    <div className='flex h-screen w-screen items-center justify-center bg-black'>
      <div className='border-2 p-20 border-emerald-600 rounded-xl'>
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className='flex flex-col items-center justify-center p-4 text-white'>
          <input 
          value={email}
          onChange={(e)=>{
            setEmail(e.target.value);
          }}
          required
           className='outline-none bg-transparent border-2 border-emerald-600 text-xl  py-3 px-5 rounded-full placeholder:text-gray-400 ' type='email' placeholder='Enter your email' />
          <input
          value={password}
          onChange={(e)=>{
            setPassword(e.target.value);
          }}
          required
           className=' outline-none bg-transparent border-2 border-emerald-600 text-xl  py-3 px-5 rounded-full placeholder:text-gray-400 mt-3' type='password' placeholder='Enter your password' />
          <button type='submit' className='text-white outline-none border-2 bg-emerald-600 text-xl  py-3 px-5 rounded-full mt-5'>Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login;