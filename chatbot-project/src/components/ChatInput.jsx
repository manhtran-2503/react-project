import { useState} from 'react';
import { Chatbot } from 'supersimpledev';
import LoadingSpinnerGif from '../assets/loading-spinner.gif';
import './ChatInput.css';
import dayjs from 'dayjs';


export function ChatInput({chatMessages, setChatMessages, isLoading, setIsLoading}) {
  const [inputText, setInputText] = useState('');

  function saveInputText(event) {
    if(isLoading === 'loaded'){
      setInputText(event.target.value);
    }
  }

  function onKeyDown(event) {
    if(event.key === 'Enter'){
      setInputText(event.target.value);
      sendMessage();
    }
    if(event.key === 'Escape'){
      setInputText('');
    }
  }

  async function sendMessage(){
    if(inputText === ''){
      return;
    }
    setIsLoading('loading');
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: "user",
        time: dayjs().format('h:mma'),
        id: crypto.randomUUID()
      }
    ];
    
    setChatMessages(newChatMessages);

    setInputText('');

    setChatMessages ([
      ...newChatMessages,
      {
        message: <img className="loading-img" src={LoadingSpinnerGif}/>,
        sender: 'robot',
        id: crypto.randomUUID()
      }]);
    
    const response = await(Chatbot.getResponseAsync(inputText));
    
    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        time: dayjs().format('h:mma'),
        id: crypto.randomUUID()
      }
    ]);

    setIsLoading('loaded');
  }
  //console.log(isLoading);


  function clearMessages(){
    localStorage.removeItem('messages');
    setChatMessages([]);
  }

  return (
    <div className= 'chat-input-container'>
      <input
        className= 'text-input'
        placeholder="Send a message to Chatbot" 
        size="30"
        onChange= {saveInputText}
        value = {inputText}
        onKeyDown= {onKeyDown}
      />
      <button
        onClick={sendMessage}
        className= "send-button"
      >Send</button>
      <button
        onClick={clearMessages}
        className= "clear-button"
      >
        Clear
      </button>
    </div>
  );
}