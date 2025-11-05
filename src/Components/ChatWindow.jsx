import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";



const ChatWindow = ({ message, loading }) => {
    const chatEndRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [message, loading]);

    return (
        <div className="flex-1 overflow-y-auto p-4 pb-24 thin-scrollbar bg-gray-100">

            {message.map((message, index) => (
                <MessageBubble key={index} text={message.text} isUser={message.isUser} />
            ))}


            {loading && (
                <MessageBubble text="Agent is typing..." isUser={false} />
            )}

            <div ref={chatEndRef} />

        </div>
    )
}


export default ChatWindow;