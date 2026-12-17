
// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   Headphones,
//   MessageCircle,
//   Minus,
//   Send,
//   Sparkles,
//   X,
// } from "lucide-react";

// const initialMessages = [
//   {
//     id: 1,
//     sender: "support",
//     text: "Hello! Welcome to EstateFlow.",
//     time: "Now",
//   },
//   {
//     id: 2,
//     sender: "support",
//     text: "How can we help you find your perfect property today?",
//     time: "Now",
//   },
// ];

// const FloatingChat = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [message, setMessage] = useState("");
//   const [messages, setMessages] = useState(initialMessages);

//   const handleSendMessage = (event) => {
//     event.preventDefault();

//     const trimmedMessage = message.trim();

//     if (!trimmedMessage) return;

//     setMessages((previousMessages) => [
//       ...previousMessages,
//       {
//         id: Date.now(),
//         sender: "user",
//         text: trimmedMessage,
//         time: "Now",
//       },
//     ]);

//     setMessage("");
//   };

//   return (
//     <>
//       {/* Chat Window */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: 25, scale: 0.95 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: 20, scale: 0.95 }}
//             transition={{ duration: 0.25 }}
//             className="fixed bottom-1 right-4 z-[1001] flex h-[min(520px,calc(100dvh-300px))] w-[calc(100vw-32px)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl sm:bottom-[272px] sm:right-8"
//             role="dialog"
//             aria-label="EstateFlow chat preview"
//           >
//             {/* Header */}
//             <div className="flex items-center justify-between bg-[#10172A] px-5 py-4 text-white">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500">
//                   <Headphones size={22} />
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-bold">EstateFlow Support</h3>

//                   <div className="mt-1 flex items-center gap-1.5">
//                     <span className="h-2 w-2 rounded-full bg-emerald-400" />
//                     <span className="text-[11px] text-slate-300">
//                       Demo chat preview
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-1">
//                 <button
//                   type="button"
//                   onClick={() => setIsOpen(false)}
//                   aria-label="Minimize chat"
//                   className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white"
//                 >
//                   <Minus size={18} />
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => setIsOpen(false)}
//                   aria-label="Close chat"
//                   className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white"
//                 >
//                   <X size={18} />
//                 </button>
//               </div>
//             </div>

//             {/* Welcome Banner */}
//             <div className="border-b border-[var(--color-border)] bg-[var(--color-surface-secondary)] px-5 py-3">
//               <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-text-primary)]">
//                 <Sparkles size={14} className="text-indigo-500" />
//                 We're here to help you!
//               </div>
//             </div>

//             {/* Messages */}
//             <div className="flex-1 space-y-4 overflow-y-auto p-4">
//               {messages.map((item) => {
//                 const isUser = item.sender === "user";

//                 return (
//                   <div
//                     key={item.id}
//                     className={`flex ${
//                       isUser ? "justify-end" : "justify-start"
//                     }`}
//                   >
//                     <div
//                       className={`max-w-[85%] rounded-2xl px-4 py-3 ${
//                         isUser
//                           ? "rounded-br-sm bg-indigo-600 text-white"
//                           : "rounded-bl-sm bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)]"
//                       }`}
//                     >
//                       <p className="text-sm leading-6">{item.text}</p>

//                       <p
//                         className={`mt-1 text-[10px] ${
//                           isUser
//                             ? "text-indigo-100"
//                             : "text-[var(--color-text-secondary)]"
//                         }`}
//                       >
//                         {item.time}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//             {/* Demo Notice */}
//             <div className="px-4 pb-2">
//               <p className="text-center text-[10px] text-[var(--color-text-secondary)]">
//                 Preview only — messages are not sent to support.
//               </p>
//             </div>

//             {/* Message Input */}
//             <form
//               onSubmit={handleSendMessage}
//               className="flex items-center gap-2 border-t border-[var(--color-border)] p-3"
//             >
//               <input
//                 type="text"
//                 value={message}
//                 onChange={(event) => setMessage(event.target.value)}
//                 placeholder="Type your message..."
//                 aria-label="Type your message"
//                 className="min-w-0 flex-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-sm text-[var(--color-text-primary)] outline-none transition placeholder:text-[var(--color-text-secondary)] focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
//               />

//               <button
//                 type="submit"
//                 disabled={!message.trim()}
//                 aria-label="Send demo message"
//                 className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
//               >
//                 <Send size={17} />
//               </button>
//             </form>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Floating Chat Button */}
//       <motion.button
//         type="button"
//         onClick={() => setIsOpen((previous) => !previous)}
//         whileHover={{ scale: 1.07 }}
//         whileTap={{ scale: 0.94 }}
//         aria-label={isOpen ? "Close chat" : "Open chat"}
//         className="fixed bottom-24 right-6 z-[1002] flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-white shadow-xl shadow-indigo-600/25 transition-colors hover:bg-indigo-700 sm:right-8"
//       >
//         {isOpen ? (
//           <X size={25} />
//         ) : (
//           <MessageCircle size={25} />
//         )}

//         {!isOpen && (
//           <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-emerald-400" />
//         )}
//       </motion.button>
//     </>
//   );
// };

// export default FloatingChat;
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Headphones,
  MessageCircle,
  Minus,
  Send,
  Sparkles,
  X,
} from "lucide-react";

const initialMessages = [
  {
    id: 1,
    sender: "support",
    text: "Hello! Welcome to EstateFlow.",
    time: "Now",
  },
  {
    id: 2,
    sender: "support",
    text: "How can we help you find your perfect property today?",
    time: "Now",
  },
];

const FloatingChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(initialMessages);

  const handleSendMessage = (event) => {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    setMessages((previousMessages) => [
      ...previousMessages,
      {
        id: Date.now(),
        sender: "user",
        text: trimmedMessage,
        time: "Now",
      },
    ]);

    setMessage("");
  };

  return (
    <>
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-[224px] right-5 z-[1020] flex h-[min(480px,calc(100dvh-248px))] w-[calc(100vw-40px)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl sm:bottom-[248px] sm:right-8"
            role="dialog"
            aria-label="EstateFlow chat preview"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-[#10172A] px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500">
                  <Headphones size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-bold">EstateFlow Support</h3>

                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="text-[11px] text-slate-300">
                      Demo chat preview
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Minimize chat"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <Minus size={18} />
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Welcome Banner */}
            <div className="border-b border-[var(--color-border)] bg-[var(--color-surface-secondary)] px-5 py-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-text-primary)]">
                <Sparkles size={14} className="text-indigo-500" />
                We&apos;re here to help you!
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {messages.map((item) => {
                const isUser = item.sender === "user";

                return (
                  <div
                    key={item.id}
                    className={`flex ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                        isUser
                          ? "rounded-br-sm bg-indigo-600 text-white"
                          : "rounded-bl-sm bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)]"
                      }`}
                    >
                      <p className="text-sm leading-6">{item.text}</p>

                      <p
                        className={`mt-1 text-[10px] ${
                          isUser
                            ? "text-indigo-100"
                            : "text-[var(--color-text-secondary)]"
                        }`}
                      >
                        {item.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Demo Notice */}
            <div className="px-4 pb-2">
              <p className="text-center text-[10px] text-[var(--color-text-secondary)]">
                Preview only — messages are not sent to support.
              </p>
            </div>

            {/* Message Input */}
            <form
              onSubmit={handleSendMessage}
              className="flex items-center gap-2 border-t border-[var(--color-border)] p-3"
            >
              <input
                type="text"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Type your message..."
                aria-label="Type your message"
                className="min-w-0 flex-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-sm text-[var(--color-text-primary)] outline-none transition placeholder:text-[var(--color-text-secondary)] focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
              />

              <button
                type="submit"
                disabled={!message.trim()}
                aria-label="Send demo message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={17} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chat Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        className="fixed bottom-[156px] right-5 z-[1010] flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-white shadow-xl shadow-indigo-600/25 transition-colors hover:bg-indigo-700 sm:bottom-[180px] sm:right-8"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}

        {!isOpen && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-emerald-400" />
        )}
      </motion.button>
    </>
  );
};

export default FloatingChat;
