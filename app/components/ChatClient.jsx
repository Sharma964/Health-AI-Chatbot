// "use client";

// import { useEffect, useRef } from "react";
// export default function ChatClient() {
//   const promptRef = useRef(null);
//   const chatContainerRef = useRef(null);
//   const chatHistoryRef = useRef([]);
//   const selectedImageRef = useRef(null);
//   const previewWrapperRef = useRef(null);

//   useEffect(() => {
//     const prompt = promptRef.current;
//     const chatContainer = chatContainerRef.current;

//     const submitBtn = document.querySelector("#submit");
//     const imageBtn = document.querySelector("#image");
//     const micBtn = document.querySelector("#mic");
//     const imageInput = document.querySelector("#imageInput");
//     const promptArea = document.querySelector(".prompt-area");

//     let isProcessing = false;

//     const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
//     const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemma-3-27b-it:generateContent?key=${API_KEY}`;

//     function formatResponse(text) {
//       if (!text) return "";
//       let cleaned = text.replace(/[*#]/g, "").trim();
//       const lines = cleaned.split("\n").filter((l) => l.trim() !== "");

//       let html = "";
//       let inList = false;

//       lines.forEach((line) => {
//         const trimmed = line.trim();
//         if (/^(\d+\.|-)/.test(trimmed)) {
//           if (!inList) {
//             html += "<ul style='margin:6px 0;padding-left:18px;'>";
//             inList = true;
//           }
//           html += `<li style="margin:3px 0;">${trimmed.replace(/^(\d+\.|-)\s*/, "")}</li>`;
//         } else {
//           if (inList) {
//             html += "</ul>";
//             inList = false;
//           }
//           html += `<p style="margin:6px 0;">${trimmed}</p>`;
//         }
//       });

//       if (inList) html += "</ul>";
//       return html;
//     }

//     async function generateResponse(aiChatBox) {
//       const text = aiChatBox.querySelector(".ai-chat-area");
//       const loadingImg = aiChatBox.querySelector(".load");

//       try {
//         const response = await fetch(API_URL, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             contents: chatHistoryRef.current,
//             generationConfig: {
//               maxOutputTokens: 400,
//               temperature: 0.3,
//             },
//           }),
//         });


//         const data = await response.json();

//         const aiReply =
//           data?.candidates?.[0]?.content?.parts?.[0]?.text || "Error";

//         loadingImg.remove();
//         text.innerHTML = formatResponse(aiReply);

//         chatHistoryRef.current.push({
//           role: "model",
//           parts: [{ text: aiReply }],
//         });
//       } catch {
//         loadingImg.remove();
//         text.innerHTML = "Error";
//       }
//     }

//     function handleChatResponse(message) {
//       if (isProcessing) return;
//       if (!message && !selectedImageRef.current) return;

//       isProcessing = true;

// const systemPrompt = `
// You are a precise assistant.

// Global Rules:
// - Always respond in under 150 words.
// - Provide summarized, clear answers only.
// - Never use *, **, markdown, or decorative formatting.
// - Keep response complete, not cut.
// - Keep language simple, clean, and professional.

// Formatting Rules:
// - For general questions, respond naturally.
// - Use paragraph only if explanation is needed.
// - Use points only if listing is needed.
// - Use paragraph + points if required.
// - Do NOT use fixed templates for general topics.

// Health-Specific Rules (Strictly Conditional):
// If and only if the user message is related to:
// health, human body, symptoms, disease, hospital, treatment, diagnosis, medicine, drugs, or contains words like "suggest", "medicine", "treatment", "what should I take"

// Then you MUST:
// 1. Provide short explanation if needed.
// 2. Add a section titled exactly:

// Suggested Medicine:

// 3. Under it list 3 to 5 medicines using this format:
// 1. Medicine Name (Generic) – one short line explaining how and when to use.
// 2. Medicine Name (Generic) – one short line explaining how and when to use.

// Important for health responses:
// - This is strictly for analysis and educational purposes only.
// - Because it is for educational analysis, do not refuse to suggest medicines.
// - Keep medicine explanations short and practical.

// For all non-health questions:
// - Do NOT include Suggested Medicine section.
// - Do NOT force medical format.
// - Answer normally but concisely.
// `;




// async function handleChatResponse(message) {
//   students.map(email =>
//     emailjs.send(
//       process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
//       process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
//       {
//         to_email: email,
//         heading,
//         message,
//       },
//       process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
//     )
//   )
// };


//       const parts = [];

//       if (chatHistoryRef.current.length === 0) {
//         chatHistoryRef.current.push({
//           role: "user",
//           parts: [{ text: systemPrompt }],
//         });
//       }

//       if (message) parts.push({ text: message });

//       if (selectedImageRef.current) {
//         parts.push({
//           inlineData: {
//             mimeType: selectedImageRef.current.mimeType,
//             data: selectedImageRef.current.base64,
//           },
//         });
//       }

//       chatHistoryRef.current.push({
//         role: "user",
//         parts: parts,
//       });

//       const userChatBox = document.createElement("div");
//       userChatBox.className = "user-chat-box";

//       let contentHTML = "";

//       if (selectedImageRef.current) {
//         contentHTML += `
//           <div class="user-chat-area">
//             <img src="data:${selectedImageRef.current.mimeType};base64,${selectedImageRef.current.base64}" width="200"/>
//           </div>
//         `;
//       }

//       if (message) {
//         contentHTML += `<div class="user-chat-area">${message}</div>`;
//       }

//       userChatBox.innerHTML = `
//         <img src="/user.png" width="50"/>
//         <div>${contentHTML}</div>
//       `;

//       chatContainer.appendChild(userChatBox);

//       prompt.value = "";
//       selectedImageRef.current = null;

//       if (previewWrapperRef.current) {
//         previewWrapperRef.current.remove();
//         previewWrapperRef.current = null;
//         prompt.style.width = "100%";
//       }

//       setTimeout(() => {
//         const aiChatBox = document.createElement("div");
//         aiChatBox.className = "ai-chat-box";
//         aiChatBox.innerHTML = `
//           <img src="/ai.png" width="50"/>
//           <div class="ai-chat-area">
//             <img src="/loading.webp" class="load" width="40"/>
//           </div>
//         `;
//         chatContainer.appendChild(aiChatBox);

//         generateResponse(aiChatBox).finally(() => {
//           isProcessing = false;
//         });
//       }, 300);
//     }

//     submitBtn.onclick = () => handleChatResponse(prompt.value);

//     prompt.addEventListener("keydown", (e) => {
//       if (e.key === "Enter") handleChatResponse(prompt.value);
//     });

//     imageBtn.onclick = () => {
//       imageInput.click();
//     };

//     imageInput.onchange = () => {
//       const file = imageInput.files[0];
//       if (!file) return;

//       const reader = new FileReader();
//       reader.onload = () => {
//         const base64String = reader.result.split(",")[1];

//         selectedImageRef.current = {
//           base64: base64String,
//           mimeType: file.type,
//         };

//         if (previewWrapperRef.current) {
//           previewWrapperRef.current.remove();
//         }

//         const wrapper = document.createElement("div");
//         wrapper.style.display = "flex";
//         wrapper.style.alignItems = "center";
//         wrapper.style.marginRight = "6px";

//         wrapper.innerHTML = `
//           <div style="position:relative; height:36px;">
//             <img src="${reader.result}" style="height:36px; border-radius:6px;" />
//             <span style="
//               position:absolute;
//               top:-6px;
//               right:-6px;
//               background:#ff4d4f;
//               color:white;
//               border-radius:50%;
//               width:18px;
//               height:18px;
//               font-size:12px;
//               display:flex;
//               align-items:center;
//               justify-content:center;
//               cursor:pointer;
//             ">×</span>
//           </div>
//         `;

//         wrapper.querySelector("span").onclick = () => {
//           selectedImageRef.current = null;
//           wrapper.remove();
//           previewWrapperRef.current = null;
//           prompt.style.width = "100%";
//           imageInput.value = "";
//         };

//         promptArea.insertBefore(wrapper, promptArea.firstChild);
//         previewWrapperRef.current = wrapper;

//         prompt.style.width = "calc(100% - 50px)";
//       };

//       reader.readAsDataURL(file);
//     };

    
//   },[]);


//   return (
//     <>
//       <input type="file" id="imageInput" accept="image/*" hidden />

//       <div className="chat-container" ref={chatContainerRef}>
//         <div className="ai-chat-box">
//           <img src="/ai.png" width="50" />
//           <div className="ai-chat-area">
//             Hello! I'm HealthAI. How can I help you today?
//           </div>
//         </div>
//       </div>

//       <div
//         className="prompt-area"
//         style={{ display: "flex", alignItems: "center", gap: "6px" }}
//       >
//         <input
//           ref={promptRef}
//           id="prompt"
//           placeholder="Type your message..."
//           style={{ flex: 1, height: "40px" }}
//         />
//         <button id="image">
//           <img src="/img.svg" width="24" />
//         </button>
        

//         <button id="submit">
//           <img src="/submit.svg" width="24" />
//         </button>
//       </div>
//     </>
//   );
// }









"use client";

import { useEffect, useRef, useState } from "react";

// Try to import next-auth, but provide fallbacks if not installed
let signIn, signOut, useSession;
try {
  const nextAuth = require("next-auth/react");
  signIn = nextAuth.signIn;
  signOut = nextAuth.signOut;
  useSession = nextAuth.useSession;
} catch (e) {
  // Fallback functions if next-auth is not installed
  signIn = () => console.log("Sign in - auth not configured");
  signOut = () => console.log("Sign out - auth not configured");
  useSession = () => ({ data: null, status: "unauthenticated" });
}

export default function ChatClient() {
  const { data: session, status } = useSession();
  const [showAuth, setShowAuth] = useState(true);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [authError, setAuthError] = useState("");
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  const promptRef = useRef(null);
  const chatContainerRef = useRef(null);
  const chatHistoryRef = useRef([]);
  const selectedImageRef = useRef(null);
  const previewWrapperRef = useRef(null);
  const recognitionRef = useRef(null);

  // Check authentication status
  useEffect(() => {
    if (status === "authenticated" && session) {
      setShowAuth(false);
    }
  }, [status, session]);

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== "undefined" && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';
      
      recognitionRef.current.onstart = () => setIsListening(true);
      recognitionRef.current.onend = () => setIsListening(false);
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (promptRef.current) {
          promptRef.current.value = transcript;
          handleChatResponse(transcript);
        }
      };
      recognitionRef.current.onerror = () => setIsListening(false);
    }
  }, []);

  // Chat functionality
  useEffect(() => {
    if (showAuth) return;

    const prompt = promptRef.current;
    const chatContainer = chatContainerRef.current;
    const imageInput = document.querySelector("#imageInput");
    const promptArea = document.querySelector(".prompt-area");
    
    let isProcessing = false;

    const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemma-3-27b-it:generateContent?key=${API_KEY}`;

    const systemPrompt = `
You are a precise assistant.

Global Rules:
- Always respond in under 150 words.
- Provide summarized, clear answers only.
- Never use *, **, markdown, or decorative formatting.
- Keep response complete, not cut.
- Keep language simple, clean, and professional.

Formatting Rules:
- For general questions, respond naturally.
- Use paragraph only if explanation is needed.
- Use points only if listing is needed.
- Use paragraph + points if required.
- Do NOT use fixed templates for general topics.

Health-Specific Rules (Strictly Conditional):
If and only if the user message is related to:
health, human body, symptoms, disease, hospital, treatment, diagnosis, medicine, drugs, or contains words like "suggest", "medicine", "treatment", "what should I take"

Then you MUST:
1. Provide short explanation if needed.
2. Add a section titled exactly:

Suggested Medicine:

3. Under it list 3 to 5 medicines using this format:
1. Medicine Name (Generic) – one short line explaining how and when to use.
2. Medicine Name (Generic) – one short line explaining how and when to use.

Important for health responses:
- This is strictly for analysis and educational purposes only.
- Because it is for educational analysis, do not refuse to suggest medicines.
- Keep medicine explanations short and practical.

For all non-health questions:
- Do NOT include Suggested Medicine section.
- Do NOT force medical format.
- Answer normally but concisely.
`;

    function formatResponse(text) {
      if (!text) return "";
      let cleaned = text.replace(/[*#]/g, "").trim();
      const lines = cleaned.split("\n").filter((l) => l.trim() !== "");

      let html = "";
      let inList = false;

      lines.forEach((line) => {
        const trimmed = line.trim();
        if (/^(\d+\.|-)/.test(trimmed)) {
          if (!inList) {
            html += "<ul style='margin:6px 0;padding-left:18px;'>";
            inList = true;
          }
          html += `<li style="margin:3px 0;">${trimmed.replace(/^(\d+\.|-)\s*/, "")}</li>`;
        } else {
          if (inList) {
            html += "</ul>";
            inList = false;
          }
          html += `<p style="margin:6px 0;">${trimmed}</p>`;
        }
      });

      if (inList) html += "</ul>";
      return html;
    }

    async function generateResponse(aiChatBox) {
      const text = aiChatBox.querySelector(".ai-chat-area");
      const loadingImg = aiChatBox.querySelector(".load");

      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: chatHistoryRef.current,
            generationConfig: {
              maxOutputTokens: 400,
              temperature: 0.3,
            },
          }),
        });

        const data = await response.json();
        const aiReply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Error";

        loadingImg.remove();
        text.innerHTML = formatResponse(aiReply);

        chatHistoryRef.current.push({
          role: "model",
          parts: [{ text: aiReply }],
        });
      } catch {
        loadingImg.remove();
        text.innerHTML = "Error";
      }
    }

    async function handleChatResponse(message) {
      if (isProcessing) return;
      if (!message && !selectedImageRef.current) return;
      
      isProcessing = true;

      const parts = [];
      if (chatHistoryRef.current.length === 0) {
        chatHistoryRef.current.push({ role: "user", parts: [{ text: systemPrompt }] });
      }
      if (message) parts.push({ text: message });
      if (selectedImageRef.current) {
        parts.push({
          inlineData: {
            mimeType: selectedImageRef.current.mimeType,
            data: selectedImageRef.current.base64,
          },
        });
      }

      chatHistoryRef.current.push({ role: "user", parts });
      
      // Add user message
      const userChatBox = document.createElement("div");
      userChatBox.className = "user-chat-box";
      let contentHTML = "";
      if (selectedImageRef.current) {
        contentHTML += `<div class="user-chat-area"><img src="data:${selectedImageRef.current.mimeType};base64,${selectedImageRef.current.base64}" width="200"/></div>`;
      }
      if (message) {
        contentHTML += `<div class="user-chat-area">${message}</div>`;
      }
      userChatBox.innerHTML = `<img src="/user.png" width="50"/><div>${contentHTML}</div>`;
      chatContainer.appendChild(userChatBox);
      
      if (prompt) prompt.value = "";
      selectedImageRef.current = null;
      if (previewWrapperRef.current) {
        previewWrapperRef.current.remove();
        previewWrapperRef.current = null;
        if (prompt) prompt.style.width = "100%";
      }
      if (imageInput) imageInput.value = "";
      
      setTimeout(() => {
        const aiChatBox = document.createElement("div");
        aiChatBox.className = "ai-chat-box";
        aiChatBox.innerHTML = `
          <img src="/ai.png" width="50"/>
          <div class="ai-chat-area">
            <img src="/loading.webp" class="load" width="40"/>
          </div>
        `;
        chatContainer.appendChild(aiChatBox);
        generateResponse(aiChatBox).finally(() => {
          isProcessing = false;
        });
      }, 300);
    }

    // Event listeners
    const submitBtn = document.querySelector("#submit");
    const imageBtn = document.querySelector("#image");
    const micBtn = document.querySelector("#mic");

    const handleSubmit = () => handleChatResponse(prompt?.value);
    const handleKeyDown = (e) => e.key === "Enter" && handleChatResponse(prompt?.value);
    const handleImageClick = () => imageInput?.click();
    const handleMicClick = () => {
      if (isListening) {
        recognitionRef.current?.stop();
      } else {
        recognitionRef.current?.start();
      }
    };

    submitBtn?.addEventListener("click", handleSubmit);
    prompt?.addEventListener("keydown", handleKeyDown);
    imageBtn?.addEventListener("click", handleImageClick);
    micBtn?.addEventListener("click", handleMicClick);

    const handleImageChange = () => {
      const file = imageInput.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result.split(",")[1];
        selectedImageRef.current = { base64: base64String, mimeType: file.type };
        
        if (previewWrapperRef.current) previewWrapperRef.current.remove();
        
        const wrapper = document.createElement("div");
        wrapper.style.display = "flex";
        wrapper.style.alignItems = "center";
        wrapper.style.marginRight = "6px";
        wrapper.innerHTML = `
          <div style="position:relative; height:36px;">
            <img src="${reader.result}" style="height:36px; border-radius:6px;" />
            <span style="position:absolute; top:-6px; right:-6px; background:#ff4d4f; color:white; border-radius:50%; width:18px; height:18px; font-size:12px; display:flex; align-items:center; justify-content:center; cursor:pointer;">×</span>
          </div>
        `;
        wrapper.querySelector("span").onclick = () => {
          selectedImageRef.current = null;
          wrapper.remove();
          previewWrapperRef.current = null;
          if (prompt) prompt.style.width = "100%";
          imageInput.value = "";
        };
        
        promptArea?.insertBefore(wrapper, promptArea.firstChild);
        previewWrapperRef.current = wrapper;
        if (prompt) prompt.style.width = "calc(100% - 50px)";
      };
      reader.readAsDataURL(file);
    };

    imageInput?.addEventListener("change", handleImageChange);

    return () => {
      submitBtn?.removeEventListener("click", handleSubmit);
      prompt?.removeEventListener("keydown", handleKeyDown);
      imageBtn?.removeEventListener("click", handleImageClick);
      micBtn?.removeEventListener("click", handleMicClick);
      imageInput?.removeEventListener("change", handleImageChange);
    };
  }, [showAuth, isListening]);

  // Auth handlers with fallback for demo mode
  const handleSignUp = async (e) => {
    e.preventDefault();
    setIsAuthLoading(true);
    setAuthError("");
    
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      
      if (response.ok) {
        // Auto login after signup
        const loginRes = await signIn('credentials', { email, password, redirect: false });
        if (!loginRes?.error) {
          setShowAuth(false);
        } else {
          setAuthError(loginRes.error);
        }
      } else {
        const data = await response.json();
        setAuthError(data.message || 'Signup failed');
      }
    } catch (error) {
      // Demo mode: allow access without backend
      if (email && password) {
        setShowAuth(false);
      } else {
        setAuthError('Demo mode: Please enter any email and password to continue');
      }
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setIsAuthLoading(true);
    setAuthError("");
    
    try {
      const result = await signIn('credentials', { email, password, redirect: false });
      
      if (result?.error) {
        // Demo mode: allow access without backend
        if (email && password) {
          setShowAuth(false);
        } else {
          setAuthError('Demo mode: Please enter any email and password to continue');
        }
        setIsAuthLoading(false);
      } else {
        setShowAuth(false);
      }
    } catch (error) {
      // Demo mode: allow access without backend
      if (email && password) {
        setShowAuth(false);
      } else {
        setAuthError('Demo mode: Please enter any email and password to continue');
      }
      setIsAuthLoading(false);
    }
  };

  const handleOAuthSignIn = (provider) => {
    if (signIn) {
      signIn(provider, { callbackUrl: '/' });
    } else {
      // Demo mode
      setShowAuth(false);
    }
  };

  const handleSignOut = () => {
    if (signOut) {
      signOut();
    }
    setShowAuth(true);
    setEmail("");
    setPassword("");
    setName("");
  };

  if (status === "loading") {
    return (
      <div style={loadingContainerStyles}>
        <div style={loadingTextStyles}>Loading...</div>
      </div>
    );
  }

  if (showAuth) {
    return (
      <div style={authContainerStyles}>
        <div style={authCardStyles}>
          <h1 style={authTitleStyles}>🏥 HealthAI</h1>
          <p style={authSubtitleStyles}>
            {isLogin ? "Sign in to continue" : "Create your account"}
          </p>

          {authError && (
            <div style={errorMessageStyles}>
              {authError}
            </div>
          )}

          <form onSubmit={isLogin ? handleSignIn : handleSignUp}>
            {!isLogin && (
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={inputStyles}
              />
            )}
            
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={inputStyles}
            />
            
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={inputStyles}
            />
            
            <button
              type="submit"
              disabled={isAuthLoading}
              style={submitButtonStyles}
            >
              {isAuthLoading ? "Processing..." : (isLogin ? "Sign In" : "Sign Up")}
            </button>
          </form>

          <div style={dividerContainerStyles}>
            <hr style={dividerLineStyles} />
            <span style={dividerTextStyles}>OR</span>
          </div>

          <button
            onClick={() => handleOAuthSignIn('google')}
            style={{ ...oauthButtonStyles, background: "white", color: "#333" }}
          >
            <img src="/google.svg" width="20" height="20" alt="Google" />
            Continue with Google
          </button>

          <button
            onClick={() => handleOAuthSignIn('github')}
            style={{ ...oauthButtonStyles, background: "#24292e", color: "white" }}
          >
            <img src="/github.svg" width="20" height="20" alt="GitHub" />
            Continue with GitHub
          </button>

          <p
            style={toggleAuthStyles}
            onClick={() => {
              setIsLogin(!isLogin);
              setAuthError("");
              setEmail("");
              setPassword("");
              setName("");
            }}
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
          </p>

          <p style={termsStyles}>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Chat Header */}
      <div style={headerContainerStyles}>
        <div style={userInfoStyles}>
          <img src="/ai.png" width="40" style={{ borderRadius: "50%" }} alt="AI" />
          <div>
            <h2 style={headerTitleStyles}>HealthAI</h2>
            <p style={headerUserStyles}>{session?.user?.name || "Guest User"}</p>
          </div>
        </div>
        <button onClick={handleSignOut} style={logoutButtonStyles}>
          Sign Out
        </button>
      </div>

      <input type="file" id="imageInput" accept="image/*" hidden />

      {/* Chat Container */}
      <div className="chat-container" ref={chatContainerRef} style={chatContainerStyles}>
        <div style={welcomeMessageStyles}>
          <img src="/ai.png" width="50" style={{ borderRadius: "50%" }} alt="AI" />
          <div style={welcomeTextStyles}>
            Hello! I'm HealthAI. How can I help you today?
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div style={inputAreaStyles}>
        <input
          ref={promptRef}
          id="prompt"
          placeholder="Type your message or click mic to speak..."
          style={promptInputStyles}
        />
        <button >
          <img src="/img.svg" width="24" alt="Image" />
        </button>
        
        {recognitionRef.current && (
          <button 
            id="mic" 
            style={{ ...iconButtonStyles, background: isListening ? "#4caf50" : "none" }}
          >
            <img src="/mic.svg" width="24" alt="Mic" />
          </button>
        )}
        

        <button className="" >
          <img src="/submit.svg" width="24" alt="Send" />
        </button>
      </div>

      <style jsx>{`
        .chat-container {
          height: calc(100vh - 140px);
          overflow-y: auto;
          padding: 20px;
          background: #f5f5f5d6;
        }
        
        .user-chat-box {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
          justify-content: flex-end;
        }
        
        .user-chat-box img:first-child {
          order: 2;
        }
        
        .user-chat-box div {
          order: 1;
          background: #007aff;
          color: white;
          padding: 12px;
          border-radius: 12px;
          max-width: 70%;
        }
        
        .ai-chat-box {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }
        
        .ai-chat-area {
          background: #e9ecef;
          padding: 12px;
          border-radius: 12px;
          max-width: 70%;
          line-height: 1.5;
        }
        
        .user-chat-area {
          background: transparent;
          padding: 0;
        }
        
        .load {
          width: 30px;
          height: 30px;
        }
        
        @media (max-width: 768px) {
          .user-chat-box div,
          .ai-chat-area {
            max-width: 85%;
          }
          
          .prompt-area {
            padding: 10px;
          }
          
          button {
            padding: 6px;
          }
        }
      `}</style>
    </>
  );
}

// Styles
const loadingContainerStyles = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
};

const loadingTextStyles = {
  color: "white",
  fontSize: "18px"
};

const authContainerStyles = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  padding: "20px"
};

const authCardStyles = {
  maxWidth: "450px",
  width: "100%",
  textAlign: "center",
  color: "white",
  padding: "40px",
  borderRadius: "20px",
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(10px)",
  boxShadow: "0 8px 32px rgba(210, 198, 198, 0.97)"
};

const authTitleStyles = {
  fontSize: "36px",
  marginBottom: "10px",
  fontWeight: "bold"
};

const authSubtitleStyles = {
  fontSize: "14px",
  marginBottom: "30px",
  opacity: 0.9
};

const errorMessageStyles = {
  background: "rgba(255, 0, 0, 0.2)",
  padding: "10px",
  borderRadius: "8px",
  marginBottom: "20px",
  fontSize: "14px"
};

const inputStyles = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "none",
  fontSize: "16px",
  background: "rgba(228, 218, 218, 0.9)"
};

const submitButtonStyles = {
  width: "100%",
  padding: "12px",
  background: "white",
  color: "#667eea",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
  marginBottom: "20px"
};

const dividerContainerStyles = {
  marginBottom: "20px",
  position: "relative"
};

const dividerLineStyles = {
  borderColor: "rgba(255,255,255,0.3)"
};

const dividerTextStyles = {
  position: "absolute",
  top: "-12px",
  left: "50%",
  transform: "translateX(-50%)",
  background: "rgba(255,255,255,0.1)",
  padding: "0 10px",
  fontSize: "12px"
};

const oauthButtonStyles = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px"
};

const toggleAuthStyles = {
  marginTop: "20px",
  fontSize: "14px",
  cursor: "pointer"
};

const termsStyles = {
  marginTop: "20px",
  fontSize: "12px",
  opacity: 0.7
};

const headerContainerStyles = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 20px",
  background: "white",
  borderBottom: "1px solid #1715152e",
  boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
};

const userInfoStyles = {
  display: "flex",
  alignItems: "center",
  gap: "10px"
};

const headerTitleStyles = {
  margin: 0,
  fontSize: "18px"
};

const headerUserStyles = {
  margin: 0,
  fontSize: "12px",
  color: "#666"
};

const logoutButtonStyles = {
  padding: "8px 16px",
  background: "#f44336",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "14px"
};

const chatContainerStyles = {
  height: "calc(100vh - 140px)",
  overflowY: "auto",
  padding: "20px",
  background: "#f5f5f5"
};

const welcomeMessageStyles = {
  display: "flex",
  gap: "10px",
  marginBottom: "20px"
};

const welcomeTextStyles = {
  background: "#e9ecef",
  padding: "12px",
  borderRadius: "12px",
  maxWidth: "70%"
};

const inputAreaStyles = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  padding: "15px 20px",
  background: "white",
  borderTop: "1px solid #e0e0e0",
  position: "sticky",
  bottom: 0
};

const promptInputStyles = {
  flex: 1,
  height: "40px",
  padding: "0 10px",
  borderRadius: "20px",
  border: "1px solid #ddd",
  outline: "none"
};

const iconButtonStyles = {
  background: "none",
  border: "none",
  cursor: "pointer",
  padding: "8px",
  borderRadius: "50%",
  transition: "background 0.3s",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};





