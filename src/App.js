import { useState, useRef, useEffect } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef(null);

  const sendMessage = () => {
    if (!message) return;

    const newChat = [...chat, { text: message, sender: "user" }];
    setChat(newChat);
    setMessage("");

    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      setChat([
        ...newChat,
        {
          text: "✨ Emotion analyzed. Creating adaptive futuristic UI layout...",
          sender: "ai",
        },
      ]);
    }, 1000);
  };

  // AUTO SCROLL (like ChatGPT)
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, typing]);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background:
          "linear-gradient(270deg,#020617,#0f172a,#020617)",
        backgroundSize: "400% 400%",
        animation: "bgMove 12s ease infinite",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      {/* SIDEBAR */}
      <div
        style={{
          width: "220px",
          borderRight: "1px solid #1e293b",
          padding: "20px",
        }}
      >
        <h2 style={{ color: "#38bdf8" }}>Emotion AI</h2>

        <div style={{ marginTop: "30px", opacity: 0.7 }}>
          <p>Dashboard</p>
          <p>Personality</p>
          <p>History</p>
        </div>
      </div>

      {/* MAIN */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "720px",
            height: "80vh",
            background: "rgba(30,41,59,0.55)",
            backdropFilter: "blur(14px)",
            borderRadius: "14px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            boxShadow: "0px 0px 60px rgba(56,189,248,0.2)",
          }}
        >
          {/* HEADER */}
          <div style={{ marginBottom: "10px" }}>
            <h2>🤖 Emotion AI Companion</h2>
            <p style={{ opacity: 0.6 }}>
              Premium adaptive design assistant
            </p>
          </div>

          {/* CHAT AREA */}
          <div style={{ flex: 1, overflowY: "auto" }}>
            {/* GLOWING AVATAR */}
            <div
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                background: "#38bdf8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                marginBottom: "15px",
                boxShadow: "0px 0px 30px #38bdf8",
              }}
            >
              AI
            </div>
            
            {chat.length === 0 && (
  <div style={{
    textAlign:"center",
    marginTop:"60px",
    opacity:0.6
  }}>
    <h3>✨ Welcome to Emotion AI</h3>
    <p>Select a personality or describe your emotion to begin.</p>
  </div>
)}
            {chat.map((msg, index) => (
              <div
                key={index}
                style={{
                  textAlign:
                    msg.sender === "user" ? "right" : "left",
                  margin: "12px 0",
                }}
              >
                <span
                  style={{
                    background:
                      msg.sender === "user"
                        ? "#38bdf8"
                        : "#1e293b",
                    padding: "10px 14px",
                    borderRadius: "10px",
                    display: "inline-block",
                    maxWidth: "70%",
                  }}
                >
                  {msg.text}
                </span>
              </div>
            ))}

            {typing && (
              <p style={{ opacity: 0.6 }}>AI is thinking...</p>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* INPUT */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              marginTop: "10px",
            }}
          >
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your emotion or design idea..."
              style={{
                flex: 1,
                padding: "12px",
                borderRadius: "8px",
                border: "none",
                background: "#020617",
                color: "white",
              }}
            />

            <button
              onClick={sendMessage}
              style={{
                padding: "12px 20px",
                background: "#38bdf8",
                border: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </div>
        </div>
      </div>

      {/* BACKGROUND ANIMATION */}
      <style>
        {`
        @keyframes bgMove {
          0% {background-position:0% 50%;}
          50% {background-position:100% 50%;}
          100% {background-position:0% 50%;}
        }
      `}
      </style>
    </div>
  );
}

export default App;