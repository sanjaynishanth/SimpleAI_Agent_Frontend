import { useState } from 'react'
import './App.css'
import ChatWindow from './Components/ChatWindow'
import InputBar from './Components/InputBar'

import { mockAgentResponse } from './MockAgent'
import Header from './Components/Header'





function App() {

  const [message, setMessage] = useState([]);

  const [loading, setLoading] = useState(false);


  const handleMessage = async(message) => {
    setMessage((prev) => [
      ...prev,
      { text: message, isUser: true }
    ]);

    setLoading(true);


    const result = await mockAgentResponse(message);

    setLoading(false);

    // show bot response
    const reply = result.error
      ? result.error
      : JSON.stringify(result.response);

    setMessage((prev) => [...prev, { text: reply, isUser: false }]);


  }



  return (
    <>
      <div className='min-h-screen flex flex-col'>
        <Header/>
        <ChatWindow message={message} loading={loading}/>
        <InputBar onSend={handleMessage} />
      </div>
    </>
  )
}

export default App
