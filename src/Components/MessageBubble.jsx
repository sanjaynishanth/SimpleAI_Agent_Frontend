

const MessageBubble = ({ text, isUser }) => {
    return (
        <div className={` mt-5 ml-2 mr-2 flex ${isUser ? 'justify-end' : 'justify-start'} mb-2`}>
            <div className={`max-w-xs px-4 py-2 rounded-lg ${isUser ? 'bg-blue-500 text-white' : 'bg-gray-300 text-black'}`}>
                <p>{text}</p>
            </div>
        </div>
    )
}

export default MessageBubble;