
import { useState } from "react";

const InputBar = ({ onSend }) => {
    const [input, setInput] = useState("");


    const handlesubmit = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        onSend(input);
        setInput("");

    };

    return (
        <form onSubmit={handlesubmit} className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-[90%] max-w-3xl bg-gray-100 border rounded-xl shadow-lg p-3 flex items-center gap-2">
            <input className="flex-1 outline-none p-1 rounded-lg"  placeholder="Type a message..." value={input} onChange={(e) => setInput(e.target.value)} />

            <button className="bg-black text-white px-4 py-2 rounded-lg">Send</button>
        </form>
    )

}


export default InputBar;