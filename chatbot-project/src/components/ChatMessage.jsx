import RobotProfileImage from '../assets/istockphoto-1445426863-612x612.jpg';
import UserProfileImage from '../assets/icon-7797704_640.png';
import './ChatMessage.css';

function ChatMessage({ message, sender }) {

    return (
        <div className={sender === "robot" ? "chatbot-message" : "user-message"}>
            {sender === "robot" && (
                <img src={RobotProfileImage} alt="chatbot" className="chat-message-profile"/>
            )}
            <div className="chat-message-text">
                {message}
            </div>
            {sender === "user" && (
                <img src={UserProfileImage} alt="user" className="chat-message-profile"/>
            )}
        </div>
    );
}

export default ChatMessage;