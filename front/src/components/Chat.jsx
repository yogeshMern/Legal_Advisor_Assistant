import React, { useState, useEffect, useRef } from "react";
import { Loader2, Send, User, Bot } from "lucide-react";
import api from "../services/api";

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Format response: bold (**text**) and bullet points (*)
  const formatResponse = (text) => {
    if (!text) return null;

    return text.split("\n").map((line, index) => {
      if (!line.trim()) return null;

      // Bullet points
      if (line.trim().startsWith("*")) {
        const content = line.replace(/^\*\s*/, "").trim();
        const parts = content.split("**");
        return (
          <div key={index} className="flex items-start mb-2 ml-4">
            <span className="text-teal-400 mr-2">•</span>
            <span className="text-gray-200">
              {parts.map((part, i) =>
                i % 2 === 1 ? (
                  <strong key={i} className="text-white font-semibold">
                    {part}
                  </strong>
                ) : (
                  part
                )
              )}
            </span>
          </div>
        );
      }

      // Bold in paragraph
      if (line.includes("**")) {
        const parts = line.split("**");
        return (
          <p key={index} className="mb-3 text-gray-200">
            {parts.map((part, i) =>
              i % 2 === 1 ? (
                <strong key={i} className="text-white font-semibold">
                  {part}
                </strong>
              ) : (
                part
              )
            )}
          </p>
        );
      }

      // Regular paragraph
      return (
        <p key={index} className="mb-3 text-gray-200">
          {line}
        </p>
      );
    });
  };

  const send = async () => {
    if (!text.trim() || loading) return;

    const userMsg = { role: "user", text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setText("");
    setLoading(true);

    try {
      console.log("Sending message to backend:", userMsg.text);

      const res = await api.post("/chat", { message: userMsg.text });

      console.log("Full response:", res);
      console.log("Reply from backend:", res.reply);

      const rawReply =
        typeof res.reply === "string" && res.reply.trim() !== ""
          ? res.reply.trim()
          : "Sorry, I couldn't generate a response. Please try again.";

      setMessages((prev) => [...prev, { role: "assistant", text: rawReply }]);
    } catch (error) {
      console.error("API error:", error);
      if (error.response) console.error("Error response:", error.response);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Sorry, something went wrong. Please try again later.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-950 via-gray-900 to-gray-950 text-gray-100 flex flex-col">
      {/* Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 leading-tight text-white drop-shadow-md animate-fade-in">
          Instant UAE Legal Advice
        </h2>
        <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto animate-slide-up">
          Get accurate, AI-powered insights on UAE laws and regulations in
          real-time, tailored to your needs.
        </p>
      </section>

      {/* Chat Area */}
      <section className="flex-grow mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-gray-800/95 backdrop-blur-sm rounded-3xl shadow-xl p-6 sm:p-8 flex flex-col max-h-[700px] border border-gray-700/50">
          <h3 className="text-2xl sm:text-3xl font-semibold text-teal-400 mb-6 tracking-tight">
            Legal Chat Assistant
          </h3>

          {/* Messages */}
          <div
            className="flex-grow overflow-y-auto mb-6 space-y-4 px-3 sm:px-4 scrollbar-thin scrollbar-thumb-teal-500 scrollbar-track-gray-800 rounded-lg"
            style={{ scrollbarWidth: "thin" }}
          >
            {messages.length === 0 && (
              <p className="text-gray-400 italic mt-20 sm:mt-24 text-center animate-pulse">
                Ask a question to start the conversation...
              </p>
            )}

            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex items-start max-w-[85%] sm:max-w-[75%] p-4 sm:p-5 rounded-2xl shadow-lg transition-all duration-300 animate-slide-up ${
                  m.role === "user"
                    ? "bg-teal-600 text-white ml-auto rounded-br-none flex-row-reverse"
                    : "bg-gray-700/80 text-gray-100 rounded-bl-none flex-row"
                }`}
              >
                <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-teal-700 text-white">
                  {m.role === "user" ? <User size={22} /> : <Bot size={22} />}
                </div>
                <div className="ml-3 mr-3 flex-1">
                  <span
                    className={`block mb-1 text-xs sm:text-sm font-medium ${
                      m.role === "user" ? "text-teal-200" : "text-gray-400"
                    }`}
                  >
                    {m.role === "user" ? "You" : "Assistant"}
                  </span>
                  <div className="text-base sm:text-lg leading-relaxed whitespace-pre-wrap break-words">
                    {formatResponse(m.text)}
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-start max-w-[85%] sm:max-w-[75%] mb-4 animate-slide-up">
                <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-700 text-white">
                  <Loader2 className="animate-spin" size={22} />
                </div>
                <div className="ml-3 p-4 rounded-2xl bg-gray-700/30 border border-gray-600/20 rounded-bl-none">
                  <span className="text-gray-400 flex items-center gap-2 text-sm sm:text-base">
                    <Loader2 className="animate-spin text-teal-400" size={18} />
                    AI is processing...
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="flex space-x-3 sm:space-x-4">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder={
                loading ? "Processing your request..." : "Ask about UAE laws..."
              }
              disabled={loading}
              className="flex-grow rounded-full px-5 py-3 sm:py-4 text-white placeholder-gray-400 bg-gray-900/90 focus:outline-none focus:ring-2 focus:ring-teal-500 shadow-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
              aria-label="Type a message"
            />
            <button
              onClick={send}
              disabled={!text.trim() || loading}
              className={`bg-teal-500 hover:bg-teal-600 active:bg-teal-700 text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center ${
                !text.trim() || loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
              aria-label="Send message"
              type="button"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin mr-2" size={20} />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={20} className="mr-2" />
                  Send
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Styles */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fadeIn 0.6s ease-out;
          }
          .animate-slide-up {
            animation: slideUp 0.4s ease-out;
          }
          .scrollbar-thin::-webkit-scrollbar {
            width: 6px;
          }
          .scrollbar-thin::-webkit-scrollbar-track {
            background: #1f2937;
            border-radius: 4px;
          }
          .scrollbar-thin::-webkit-scrollbar-thumb {
            background-color: #14b8a6;
            border-radius: 4px;
            border: 1px solid #1f2937;
          }
        `}
      </style>
    </div>
  );
};

export default Chat;
