import { useState } from 'react';
import { Chatbot } from 'supersimpledev';
import './ChatInput.css';

function ChatInput({ chatMessages, setChatMessages }) {
    const [inputText, setInputText] = useState("");

    function saveInputText(event) {
        setInputText(event.target.value);
    } 

    function sendMessage() {
        setChatMessages([
            ...chatMessages,
            { message: inputText, sender: "user", id: crypto.randomUUID() },       
        ]);

        const answer = Chatbot.getResponse(inputText);
        console.log("Chatbot answer:", answer);
        setInputText("");
        setTimeout(() => {
            setChatMessages((chatMessages) => [
                ...chatMessages,
                { message: answer, sender: "robot", id: crypto.randomUUID() },
            ]);
        }, 1);
    }

    return (
        <div className="chat-input-container">
            <input 
                type="text" 
                placeholder="Send a message to Chatbot" 
                size="30" 
                onChange={saveInputText}
                value={inputText}
                className="chat-input"
            />
            <button 
                onClick={sendMessage}
                className="send-button"
            >Send</button>
        </div>
    )
}

export default ChatInput;