"use client";

import { UnifyAvatar } from "@/components/brand/UnifyLogo";
import { ChatSuggestedPrompts } from "./ChatSuggestedPrompts";
import type { ChatMessage } from "@/types";
import type React from "react";

type ChatConversationProps = {
  messages: ChatMessage[];
  isThinking: boolean;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  suggestedPrompts: string[];
  onSelectPrompt: (prompt: string) => void;
};

function AssistantMessage({ content }: { content: string }) {
  return (
    <div className="min-w-0 flex-1 text-[15px] leading-relaxed text-white/88">
      {content.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={index} className="font-semibold text-white">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={index} className="whitespace-pre-wrap">
            {part}
          </span>
        )
      )}
    </div>
  );
}

export function ChatConversation({
  messages,
  isThinking,
  scrollRef,
  suggestedPrompts,
  onSelectPrompt,
}: ChatConversationProps) {
  const hasUserMessages = messages.some((message) => message.role === "user");
  const showEmptyHero = !hasUserMessages && !isThinking;

  return (
    <div className="relative z-10 flex min-h-0 flex-1 flex-col">
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8"
        data-lenis-prevent
      >
        {showEmptyHero ? (
          <div className="mx-auto flex max-w-2xl flex-col items-center pt-[10vh] sm:pt-[14vh]">
            <UnifyAvatar size={52} />
            <h2 className="mt-5 text-center text-2xl font-semibold text-white sm:text-[28px]">
              How can I help with your campaign?
            </h2>
            <p className="mt-2 max-w-md text-center text-sm leading-relaxed text-white/50">
              Draft launch copy, plan campaign angles, and prepare team-ready
              replies - all from one conversation.
            </p>
            <ChatSuggestedPrompts
              prompts={suggestedPrompts}
              onSelectPrompt={onSelectPrompt}
            />
          </div>
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col gap-7">
            {messages.map((message) =>
              message.role === "user" ? (
                <div key={message.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-3xl bg-[#2f2f2f] px-4 py-3 text-[15px] leading-relaxed text-white sm:max-w-[72%]">
                    {message.content}
                  </div>
                </div>
              ) : (
                <div key={message.id} className="flex gap-3 sm:gap-4">
                  <UnifyAvatar size={32} />
                  <AssistantMessage content={message.content} />
                </div>
              )
            )}
            {isThinking && (
              <div className="flex gap-3 sm:gap-4">
                <UnifyAvatar size={32} />
                <div className="flex items-center gap-1.5 pt-2">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-white/35 [animation-delay:0ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-white/35 [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-white/35 [animation-delay:300ms]" />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
