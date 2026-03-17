// src/components/Chatbot.jsx
import { useState } from 'react';
import useChatbotData from './useChatbotData';

const Chatbot = () => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([]);
    const { getResponse } = useChatbotData();

    const handleSend = () => {
        if (!input.trim()) return;

        // Ajouter le message de l'utilisateur
        setMessages([...messages, { text: input, isUser: true }]);

        // Obtenir la réponse du chatbot
        const response = getResponse(input);
        setMessages([...messages, { text: input, isUser: true }, { text: response, isUser: false }]);

        setInput('');
    };

    return (
        <div className="chatbot-container">
            <div className="messages">
                {messages.map((msg, index) => (
                    <div key={index} className={msg.isUser ? 'user-message' : 'bot-message'}>
                        {msg.text}
                    </div>
                ))}
            </div>
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Posez votre question..."
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend}>Envoyer</button>
        </div>
    );
};

export default Chatbot;