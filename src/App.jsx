import React from 'react'
import Input from './controlled_input/Input'
import './globals.css'
import toast, { Toaster } from 'react-hot-toast';

const App = () => {
  return (
    <>
    <Input/>
    <Toaster />
    
    </>
  )
}

export default App