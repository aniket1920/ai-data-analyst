import { useEffect, useRef, useState } from "react";
import axios from "axios";

function ChatSection({
  chatHistory,
  setChatHistory,
  setLoading,
}) {

  const [question, setQuestion] = useState("");

  const chatEndRef = useRef(null);

  // AUTO SCROLL
  useEffect(() => {

    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [chatHistory]);

  // ASK QUESTION
  const askQuestion = async () => {

    if (!question.trim()) return;

    // USER MESSAGE
    const userMessage = {
      type: "user",
      text: question,
    };

    setChatHistory((prev) => [
      ...prev,
      userMessage,
    ]);

    const currentQuestion = question;

    setQuestion("");

    try {

      setLoading(true);

      const response = await axios.post(
        "https://ai-data-analyst-h6d2.onrender.com/chat/",
        {
          question: currentQuestion,
        }
      );

      console.log("CHAT RESPONSE:");
      console.log(response.data);

      const aiMessage = {
        type: "ai",
        text:
          response.data.answer ||
          "AI could not generate response.",
      };

      setChatHistory((prev) => [
        ...prev,
        aiMessage,
      ]);

    } catch (error) {

      console.log(error);

      const errorMessage = {
        type: "ai",
        text: "Error getting AI response.",
      };

      setChatHistory((prev) => [
        ...prev,
        errorMessage,
      ]);

    } finally {

      setLoading(false);

    }
  };

  // ENTER KEY SUPPORT
  const handleKeyDown = (e) => {

    if (e.key === "Enter") {
      askQuestion();
    }
  };

  return (
    <div className="mt-12 bg-[#111827] rounded-3xl p-8 border border-cyan-500/20">

      {/* TITLE */}
      <h2 className="text-3xl font-bold text-cyan-400 mb-6">
        AI Data Assistant
      </h2>

      {/* CHAT AREA */}
      <div className="h-[450px] overflow-y-auto bg-black/20 rounded-2xl p-6 mb-6 space-y-4">

        {chatHistory.length === 0 && (

          <div className="text-gray-500 text-center mt-24">
            Ask questions about your uploaded dataset...
          </div>

        )}

        {chatHistory.map((chat, index) => (

          <div
            key={index}
            className={`flex ${
              chat.type === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >

            <div
              className={`
                max-w-[80%]
                px-5
                py-4
                rounded-2xl
                whitespace-pre-wrap
                shadow-lg

                ${
                  chat.type === "user"
                    ? "bg-cyan-500 text-white"
                    : "bg-[#1f2937] text-gray-200 border border-cyan-500/10"
                }
              `}
            >

              <p className="text-sm leading-7">
                {chat.text}
              </p>

            </div>

          </div>

        ))}

        <div ref={chatEndRef}></div>

      </div>

      {/* INPUT AREA */}
      <div className="flex gap-4">

        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything about your dataset..."
          className="
            flex-1
            bg-black/30
            border
            border-cyan-500/20
            rounded-2xl
            px-5
            py-4
            text-white
            outline-none
            focus:border-cyan-400
          "
        />

        <button
          onClick={askQuestion}
          className="
            bg-cyan-500
            hover:bg-cyan-400
            px-8
            rounded-2xl
            font-semibold
            transition-all
          "
        >
          Ask
        </button>

      </div>

    </div>
  );
}

export default ChatSection;