import React, { useEffect, useRef, useState } from "react";

const API_BASE =
    process.env.REACT_APP_API_BASE?.replace(/\/$/, "") || "http://127.0.0.1:5000";

type Msg = { who: "user" | "bot"; text: string };

const ChatWidget: React.FC = () => {
    const [open, setOpen] = useState(false);
    const [busy, setBusy] = useState(false);
    const [messages, setMessages] = useState<Msg[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);
    const streamRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (messages.length === 0) {
            setMessages([
                { who: "bot", text: "Hi! I’m EmLa — ask about services, timelines, or pricing." },
            ]);
        }
    }, [messages.length]);

    useEffect(() => {
        streamRef.current?.scrollTo({ top: streamRef.current.scrollHeight });
    }, [messages]);

    const add = (text: string, who: Msg["who"]) =>
        setMessages((m) => [...m, { who, text }]);

    const send = async () => {
        const msg = (inputRef.current?.value || "").trim();
        if (!msg) return;
        add(msg, "user");
        if (inputRef.current) inputRef.current.value = "";
        setBusy(true);
        try {
            const res = await fetch(`${API_BASE}/ask`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: msg }),
            });
            const data = await res.json();
            add((data?.response as string) || "No response", "bot");
        } catch {
            add("Network error. Please try again.", "bot");
        } finally {
            setBusy(false);
        }
    };

    return (
        <>
            {/* Floating button */}
            <button
                onClick={() => setOpen(true)}
                className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50"
                aria-label="AI Assistant"
            >
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
            </button>

            {/* Panel */}
            {open && (
                <div className="fixed bottom-24 right-6 w-80 h-96 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 flex flex-col">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-t-lg text-white flex justify-between items-center">
                        <h3 className="font-semibold">EmLa Assistant</h3>
                        <button
                            onClick={() => setOpen(false)}
                            className="text-white hover:text-gray-200"
                            aria-label="Close chat"
                        >
                            ×
                        </button>
                    </div>

                    <div ref={streamRef} className="flex-1 p-3 overflow-auto bg-gray-50">
                        {messages.map((m, i) => (
                            <div
                                key={i}
                                className={`max-w-[85%] my-1 px-3 py-2 rounded-lg text-sm ${m.who === "user"
                                        ? "ml-auto bg-green-100 text-gray-900"
                                        : "bg-white border border-gray-200 text-gray-800"
                                    }`}
                            >
                                {m.text}
                            </div>
                        ))}
                    </div>

                    <div className="p-3 border-t bg-white">
                        <div className="flex gap-2">
                            <input
                                ref={inputRef}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm
                           text-gray-900 placeholder-gray-500 bg-white"
                                placeholder="Ask about services…"
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                        e.preventDefault();
                                        if (!busy) send();
                                    }
                                }}
                                disabled={busy}
                            />
                            <button
                                onClick={send}
                                className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-blue-700 disabled:opacity-50"
                                disabled={busy}
                            >
                                {busy ? "…" : "Send"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ChatWidget;
