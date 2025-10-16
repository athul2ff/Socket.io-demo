import React, { useEffect, useState } from 'react'
import io from 'socket.io-client'

const socket = io('http://localhost:3000');

const Chat = () => {
   const [message, setMessage] = useState('');
   const [messages, setMessages] = useState([]);

   const sendMessage = () =>{
      if(message !== ''){
        socket.emit('message',message);
      }
   }

   useEffect(() => {
     socket.on("message",(msg)=>{
        setMessages((prev)=>[...prev,msg]);
     })

     return ()=>{
        socket.off();
     }
   }, [])

   useEffect(() => {
     console.log('messages',messages);
     
   }, [messages])
   
   


    return (
        <>
        <div>
            {
                messages?.map((msg)=>{
                   return <h2>{msg}</h2>
                })
            }
        </div>
        <form>
            <input type="text" placeholder='message to sent' name="msg" id="msg" onChange={(e)=>setMessage(e.target.value)}/>
            <button type='button' onClick={()=>sendMessage()}>Send Message</button>
        </form>
        </>
        
    )
}

export default Chat