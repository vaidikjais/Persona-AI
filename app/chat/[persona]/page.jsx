"use client";

import React, { use, useEffect, useRef, useState } from "react";
import { getPersonaById, getPublicPersona } from "@/lib/personas";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, LoaderCircle, Copy, RotateCcw, AlertCircle } from "lucide-react";
import { ChatHeader } from "@/components/chat-header";
import { nanoid } from "nanoid";

// New imports for Markdown and Syntax Highlighting
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/cjs/styles/prism";

export default function ChatPage({ params }) {
  const persona = getPublicPersona(getPersonaById(use(params).persona));
  if (!persona) {
    return (
      <div className="flex h-screen items-center justify-center">
        <LoaderCircle className="h-8 w-8 animate-spin" />
      </div>
    );
  }
  return <ChatInterface persona={persona} />;
}

// A new helper component to render styled code blocks
function MarkdownCodeBlock({ inline, className, children }) {
  const [isCopied, setIsCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || "");
  const codeString = String(children).replace(/\n$/, "");

  const handleCopy = () => {
    navigator.clipboard.writeText(codeString);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return !inline && match ? (
    <div className="relative my-2 rounded-xl border border-border bg-card/95 not-prose overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-4 py-2 bg-muted/70">
        <span className="text-xs text-muted-foreground">{match[1]}</span>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          {isCopied ? (
            <>
              <Copy className="h-3 w-3" /> Copied!
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" /> Copy code
            </>
          )}
        </button>
      </div>
      <SyntaxHighlighter
        style={oneDark}
        language={match[1]}
        PreTag="div"
        customStyle={{ margin: 0, padding: "1rem", background: "transparent" }}
        codeTagProps={{ style: { background: "transparent" } }}
      >
        {codeString}
      </SyntaxHighlighter>
    </div>
  ) : (
    <code className="text-sm bg-muted/50 text-foreground rounded-sm px-1 py-0.5">
      {children}
    </code>
  );
}

function ChatInterface({ persona }) {
  const chatContainerRef = useRef(null);
  const [messages, setMessages] = useState([
    {
      id: "initial",
      role: "assistant",
      content: `Hi! I'm ${persona.name}. How can I help you today?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [lastFailedPayload, setLastFailedPayload] = useState(null);
  const [copiedMessageId, setCopiedMessageId] = useState(null);

  const isErrorLikeMessage = (content) =>
    /currently unavailable|unexpected error|network issue|retry/i.test(content);

  const callChatApi = async (requestMessages) => {
    try {
      setIsLoading(true);

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: requestMessages,
          personaId: persona.id,
        }),
      });

      if (!response.ok) {
        let errorMessage = "Sorry, an unexpected error occurred.";

        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorMessage;
        } catch {
          const textError = await response.text();
          if (textError) {
            errorMessage = textError;
          }
        }

        const assistantError = {
          id: nanoid(),
          role: "assistant",
          content: errorMessage,
        };
        setMessages((prev) => [...prev, assistantError]);
        setLastFailedPayload(requestMessages);
        return;
      }

      const responseText = await response.text();
      const assistantResponse = {
        id: nanoid(),
        role: "assistant",
        content: responseText,
      };
      setMessages((prev) => [...prev, assistantResponse]);
      setLastFailedPayload(null);
    } catch {
      const assistantError = {
        id: nanoid(),
        role: "assistant",
        content: "Network issue detected. Please retry your last message.",
      };
      setMessages((prev) => [...prev, assistantError]);
      setLastFailedPayload(requestMessages);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input || !input.trim() || isLoading) return;

    const userMessage = { id: nanoid(), role: "user", content: input.trim() };
    const newMessages = [...messages, userMessage];

    setMessages(newMessages);
    setInput("");
    await callChatApi(newMessages);
  };

  const handleRetry = async () => {
    if (!lastFailedPayload || isLoading) return;
    await callChatApi(lastFailedPayload);
  };

  const handleCopyMessage = async (messageId, content) => {
    await navigator.clipboard.writeText(content);
    setCopiedMessageId(messageId);
    setTimeout(() => setCopiedMessageId(null), 1500);
  };

  const handleInputKeyDown = async (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (!input.trim() || isLoading) return;

      const userMessage = { id: nanoid(), role: "user", content: input.trim() };
      const newMessages = [...messages, userMessage];

      setMessages(newMessages);
      setInput("");
      await callChatApi(newMessages);
    }
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="relative flex flex-col h-screen overflow-hidden bg-background">
      <ChatHeader persona={persona} />
      <main ref={chatContainerRef} className="flex-1 overflow-y-auto">
        <div className="w-full max-w-3xl mx-auto p-4 sm:p-6">
          <div className="space-y-4 pb-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <Avatar className="w-10 h-10 mt-0.5 border border-border/60">
                    <AvatarImage src={persona.avatar} />
                    <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}

                <div className="flex flex-col max-w-[82%] sm:max-w-[75%]">
                  <div
                    className={`relative w-fit max-w-full p-3 sm:p-3.5 rounded-2xl border shadow-sm ${msg.role === "user" ? "ml-auto bg-primary text-primary-foreground border-primary/70" : isErrorLikeMessage(msg.content) ? "bg-destructive/10 border-destructive/40" : "bg-card/95 border-border"}`}
                  >
                    {msg.role === "assistant" &&
                      isErrorLikeMessage(msg.content) && (
                        <div className="mb-2 inline-flex items-center gap-1.5 text-xs text-destructive">
                          <AlertCircle className="h-3.5 w-3.5" />
                          Service issue
                        </div>
                      )}

                    {msg.role === "assistant" &&
                      !isErrorLikeMessage(msg.content) && (
                        <div className="absolute top-2 right-2">
                          <button
                            type="button"
                            className="inline-flex items-center justify-center h-7 w-7 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted"
                            onClick={() =>
                              handleCopyMessage(msg.id, msg.content)
                            }
                            aria-label="Copy message"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    <div
                      className={`prose prose-sm dark:prose-invert max-w-none prose-p:my-0 prose-pre:my-2 break-words ${msg.role === "assistant" && !isErrorLikeMessage(msg.content) ? "pr-8" : ""}`}
                    >
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          code: MarkdownCodeBlock,
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3">
                <Avatar className="w-9 h-9">
                  <AvatarImage src={persona.avatar} />
                  <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex items-center gap-2 max-w-md p-3 rounded-2xl border bg-card/95 border-border shadow-sm text-muted-foreground text-sm">
                  <LoaderCircle className="h-5 w-5 animate-spin" />
                  Thinking...
                </div>
              </div>
            )}
            {lastFailedPayload && !isLoading && (
              <div className="flex justify-start">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleRetry}
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Retry last response
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
      <footer className="relative z-10 border-t border-border bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65">
        <div className="w-full max-w-3xl mx-auto p-4">
          <form onSubmit={handleSubmit} className="relative">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={`Message ${persona.name}...`}
              className="h-12 rounded-full pr-14 bg-card/95 border border-primary/25 focus-visible:ring-primary/45"
            />
            <Button
              type="submit"
              size="icon"
              className="absolute top-1/2 -translate-y-1/2 right-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={!input || isLoading}
            >
              {isLoading ? (
                <LoaderCircle className="h-5 w-5 animate-spin" />
              ) : (
                <Send className="w-5" />
              )}
            </Button>
          </form>
        </div>
      </footer>
    </div>
  );
}
