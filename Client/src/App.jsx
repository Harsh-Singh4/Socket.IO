import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {io} from 'socket.io-client';
import { useEffect } from 'react'

function App() {
  const socket = io("http://localhost:3000");
  
  useEffect(()=>{
   socket.on("connect",()=>{
    console.log("connected",socket.id);
   });
   socket.on("Welcome",(e)=>{
    console.log(e);
   })
   
   return ()=>{
    socket.disconnect();
   }

  },[])

  return (
    <>
      Hi
    </>
  )
}

export default App
