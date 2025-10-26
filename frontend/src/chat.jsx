import { useState } from "react";
import CursorLogoVideo from "./assets/cursor-logo.mp4";
import { Send, FileImage, Settings } from "lucide-react";

export default function Chat({ user }) {
  const [message, setMessage] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const examplePrompts = [
    "Write documentation",
    "Optimize performance",
    "Find and fix 3 bugs",
  ];

  const handleSend = async () => {
    if (!message) return;

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setAiResponse(data.ai);
      setMessage("");
    } catch (err) {
      console.error(err);
      setAiResponse("Error: Unable to get AI response.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#0d0f13] text-gray-200">
      {/* Top nav */}
      <nav className="flex justify-between items-center px-8 py-4 border-b border-gray-800">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <video
              src={CursorLogoVideo}
              autoPlay={false}
              loop
              muted
              playsInline
              className="w-8 h-8 rounded hover:play"
              onMouseEnter={(e) => e.target.play()}
              onMouseLeave={(e) => e.target.pause()}
            />
            <span className="text-xl font-semibold text-white">Cursor</span>
          </div>
          <div className="flex space-x-6 text-gray-400 justify-center flex-grow">
            <button className="hover:text-white transition">Agents</button>
            <button className="hover:text-white transition">Dashboard</button>
          </div>
        </div>
        <button className="bg-gray-800 hover:bg-gray-700 px-3 py-1.5 rounded-full text-sm font-medium">
          {user?.name?.[0]?.toUpperCase() || "N"}
        </button>
      </nav>

      {/* Chat area */}
      <div className="flex flex-col items-center justify-center flex-grow text-center px-4">
        <div className="max-w-2xl w-full">
          <div className="relative">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask Cursor to build, fix bugs, explore"
              className="w-full h-24 bg-[#16191f] text-gray-200 rounded-xl p-4 text-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ></textarea>

            <div className="absolute bottom-4 right-4 flex space-x-3">
              <button className="p-2 text-gray-400 hover:text-white transition">
                <FileImage size={18} />
              </button>
              <button
                onClick={handleSend}
                className="p-2 text-gray-400 hover:text-white transition"
              >
                <Send size={18} />
              </button>
            </div>

            <div className="absolute bottom-4 left-4 text-sm text-gray-400 flex items-center space-x-2">
              <span className="flex items-center space-x-1">
                <span className="text-gray-300">GPT-5</span>
              </span>
            </div>
          </div>

          <div className="mt-4 text-left text-gray-200 bg-[#1c2027] rounded-lg p-4 min-h-[80px] whitespace-pre-wrap">
            {loading ? "AI is typing..." : aiResponse}
          </div>


          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {examplePrompts.map((prompt, i) => (
              <button
                key={i}
                className="flex items-center space-x-2 px-4 py-2 bg-[#16191f] hover:bg-[#1c2027] rounded-full text-sm font-medium text-gray-300 border border-gray-800 transition"
                onClick={() => setMessage(prompt)}
              >
                <Settings size={16} className="text-gray-400" />
                <span>{prompt}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
