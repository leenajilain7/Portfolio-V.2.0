"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { answerPortfolioQuestion } from "@/data/chatbotKnowledge";

type ChatMessage = { id: number; role: "assistant" | "user"; text: string };

const suggestedQuestions = [
  { group: "About Leena", questions: ["Where is Leena from?", "Tell me about Leena.", "What are her interests?", "What are her strengths?", "What is one area she is improving?"] },
  { group: "Education", questions: ["Where does she study?", "What degree is she following?", "What is her academic background?"] },
  { group: "Experience", questions: ["Where has she worked?", "Tell me about her experience at QuickMan.", "What were her responsibilities?", "What was her previous position?"] },
  { group: "Technical Skills", questions: ["What programming languages does she know?", "Does she know Flutter?", "Does she have React and Next.js experience?", "What backend technologies has she used?"] },
  { group: "Projects", questions: ["What projects has she developed?", "Tell me about Elder Bliss.", "Tell me about TaskFlow.", "What is her current portfolio project?"] },
  { group: "Leadership and Community", questions: ["What leadership positions has she held?", "Tell me about her Mozilla Campus Club experience.", "What was her role in the SLIIT FOSS Community?"] },
  { group: "Certifications and Achievements", questions: ["What certifications does she have?", "What academic achievements has she received?"] },
  { group: "Career", questions: ["What type of job is she looking for?", "What are her career goals?", "How can I contact her?"] },
];

const welcome = "Hiii! Welcome to Leena's Portfolio! I'm Leena's virtual assistant. 😊\n\nCurious about her journey, projects, skills, or experience? I'm here to help you explore!";

export function PortfolioChatbot() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const nextMessageId = useRef(1);
  const previousEntryId = useRef<string | undefined>(undefined);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    messagesEndRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [open, messages, typing]);

  useEffect(() => () => clearTimeout(typingTimer.current), []);

  function ask(question: string) {
    const trimmed = question.trim();
    if (!trimmed || typing) return;
    const userMessage = { id: nextMessageId.current++, role: "user" as const, text: trimmed };
    setMessages((current) => [...current, userMessage]);
    setDraft("");
    setSelectedQuestion("");
    setTyping(true);
    typingTimer.current = setTimeout(() => {
      const answer = answerPortfolioQuestion(trimmed, previousEntryId.current);
      if (answer.entryId) previousEntryId.current = answer.entryId;
      setMessages((current) => [...current, { id: nextMessageId.current++, role: "assistant", text: answer.text }]);
      setTyping(false);
    }, 280);
  }

  function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(draft);
  }

  function resetConversation() {
    clearTimeout(typingTimer.current);
    setTyping(false);
    setMessages([]);
    setDraft("");
    setSelectedQuestion("");
    previousEntryId.current = undefined;
    inputRef.current?.focus();
  }

  function closeChat() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div className="portfolio-chatbot">
      <section
        id="portfolio-chat-panel"
        className={`chatbot-panel${open ? " is-open" : ""}`}
        role="dialog"
        aria-labelledby="chatbot-title"
        aria-hidden={!open}
        inert={!open}
        onKeyDown={(event) => { if (event.key === "Escape") closeChat(); }}
      >
        <header className="chatbot-header">
          <div className="chatbot-header-copy">
            <p className="chatbot-eyebrow">PORTFOLIO GUIDE</p>
            <h2 id="chatbot-title">Ask about Leena</h2>
          </div>
          <div className="chatbot-header-actions">
            <button className="chatbot-reset" type="button" onClick={resetConversation} aria-label="Start a new conversation" title="Start a new conversation">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 8a6.5 6.5 0 1 0 1 4M16 4v4h-4" /></svg>
            </button>
            <button className="chatbot-close" type="button" onClick={closeChat} aria-label="Close portfolio chat">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
            </button>
          </div>
        </header>

        <div className="chatbot-messages" aria-live="polite" aria-relevant="additions text" aria-label="Conversation">
          {messages.length === 0 ? (
            <div className="chatbot-welcome">
              <div className="chatbot-mascot" aria-hidden="true">
                <span className="mascot-ear mascot-ear-left" />
                <span className="mascot-ear mascot-ear-right" />
                <span className="mascot-eye mascot-eye-left" />
                <span className="mascot-eye mascot-eye-right" />
                <span className="mascot-smile" />
                <span className="mascot-cheek mascot-cheek-left" />
                <span className="mascot-cheek mascot-cheek-right" />
              </div>
              <p>{welcome}</p>
            </div>
          ) : messages.map((message) => (
            <p className={`chatbot-message chatbot-message-${message.role}`} key={message.id}>{message.text}</p>
          ))}
          {typing && <div className="chatbot-typing" role="status" aria-label="Preparing an answer"><span /><span /><span /><span className="sr-only">Preparing an answer</span></div>}
          <div ref={messagesEndRef} />
        </div>

        <div className="chatbot-composer">
          <label className="sr-only" htmlFor="chatbot-suggested-question">Suggested questions about Leena</label>
          <div className="chatbot-select-wrap">
            <select id="chatbot-suggested-question" value={selectedQuestion} onChange={(event) => { const question = event.target.value; setSelectedQuestion(question); if (question) ask(question); }} disabled={typing}>
              <option value="">What would you like to know about Leena?</option>
              {suggestedQuestions.map(({ group, questions }) => (
                <optgroup label={group} key={group}>{questions.map((question) => <option value={question} key={question}>{question}</option>)}</optgroup>
              ))}
            </select>
            <svg className="chatbot-select-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 6 4.5 4 4.5-4" /></svg>
          </div>
          <form className="chatbot-form" onSubmit={submitQuestion}>
            <label className="sr-only" htmlFor="chatbot-question">Ask a question about Leena</label>
            <textarea
              ref={inputRef}
              id="chatbot-question"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); ask(draft); } }}
              placeholder="Ask a question…"
              autoComplete="off"
              rows={1}
            />
            <button type="submit" aria-label="Send question" disabled={!draft.trim() || typing}>Send</button>
          </form>
          <p className="chatbot-disclaimer">Answers use verified portfolio information.</p>
        </div>
      </section>

      <button
        ref={triggerRef}
        className="chatbot-launcher"
        type="button"
        aria-label={open ? "Close portfolio chat" : "Open portfolio chat"}
        aria-expanded={open}
        aria-controls="portfolio-chat-panel"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <span aria-hidden="true">×</span> : <><span aria-hidden="true">✳</span><span className="chatbot-launcher-label">Ask me</span></>}
      </button>
    </div>
  );
}
