import { useEffect, useRef } from 'react';
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css'
import  dayjs from 'dayjs';

function ChatMessages({chatMessages}) {
  const chatMessagesRef = useRef(null);
  const defaultMessage = (
    <div className="default-message">
      <p>
        Welcome to the chatbot project! Send a message using the textbox below.
      </p>
      <p>
        {dayjs().format('h:mma')}
      </p>
    </div>
    
  );
  
  useEffect(() => {
    const containerElem = chatMessagesRef.current;
    if(containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);
  
  return (
    <div 
    className="chat-messages-container"
    ref={chatMessagesRef}
    >
      {chatMessages.length === 0 
        ? defaultMessage
        : chatMessages.map((chatMessage) => {
        return (
          <ChatMessage 
            message = {chatMessage.message}
            sender = {chatMessage.sender}
            time = {chatMessage.time}
            key = {chatMessage.id}
          />
        );
      })}
    </div>
  );
}

export default ChatMessages;