import { useEffect, useState } from "react";
import { MessageCircle, Bot, X, Send, ArrowUp } from "lucide-react";

export function FloatingActions() {
  const [chat, setChat] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [msgs, setMsgs] = useState<{ role: "user" | "bot"; text: string }[]>([
    { role: "bot", text: "Hi! I'm Vinayak AI Assistant. Ask me about admissions, courses, or campus life." },
  ]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const send = () => {
    if (!input.trim()) return;
    const q = input.trim();
    setMsgs((m) => [...m, { role: "user", text: q }, { role: "bot", text: "Thanks! Our admissions team will reach out. Meanwhile, visit /admissions for details." }]);
    setInput("");
  };

  return (
    <>
      <a
        href="https://wa.me/911214567890"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-elegant hover:scale-110 transition animate-float-slow"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <button
        onClick={() => setChat((c) => !c)}
        aria-label="AI Assistant"
        className="fixed bottom-24 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-gold text-primary shadow-gold hover:scale-110 transition"
      >
        {chat ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
      </button>
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-40 right-6 z-40 grid h-12 w-12 place-items-center rounded-full border border-border bg-card text-primary shadow-soft transition hover:-translate-y-1 hover:shadow-elegant"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {chat && (
        <div className="fixed bottom-44 right-6 z-40 w-[92vw] max-w-sm rounded-2xl bg-card border border-border shadow-elegant overflow-hidden animate-fade-in-up">
          <div className="bg-navy text-primary-foreground p-4 flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-gold text-primary">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Vinayak AI Assistant</div>
              <div className="text-xs text-primary-foreground/70">Online · replies in seconds</div>
            </div>
          </div>
          <div className="max-h-72 overflow-y-auto p-4 space-y-3 bg-muted/30">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-card border border-border"}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-border flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask anything..."
              className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
            <button onClick={send} className="grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
