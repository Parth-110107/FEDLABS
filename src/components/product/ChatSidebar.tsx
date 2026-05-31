"use client";

import {
  CaretDown,
  MagnifyingGlass,
  NotePencil,
} from "@phosphor-icons/react";
import { UnifyLogo } from "@/components/brand/UnifyLogo";
import type { ChatThread } from "@/types";

type SidebarView = "chat" | "channels" | "accounts" | "team" | "runs";

type ChatSidebarProps = {
  sidebarOpen: boolean;
  activeThreadId: string;
  threads: ChatThread[];
  view: SidebarView;
  onNewChat: () => void;
  onSelectThread: (threadId: string) => void;
};

export function ChatSidebar({
  sidebarOpen,
  activeThreadId,
  threads,
  view,
  onNewChat,
  onSelectThread,
}: ChatSidebarProps) {
  return (
    <aside
      className={`unify-sidebar flex shrink-0 flex-col transition-[width] duration-200 ${
        sidebarOpen ? "w-[260px] border-r" : "w-0 overflow-hidden border-r-0"
      }`}
    >
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-3 py-3">
        <UnifyLogo size={26} showWordmark className="min-w-0 flex-1" />
      </div>

      <div className="space-y-0.5 px-2 py-2">
        <button
          type="button"
          onClick={onNewChat}
          className="flex w-full items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/[0.1]"
        >
          <NotePencil weight="fill" size={17} className="text-white/70" />
          New chat
        </button>
        <button
          type="button"
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-white/50 transition-colors hover:bg-white/[0.05] hover:text-white/75"
        >
          <MagnifyingGlass weight="fill" size={17} className="text-white/40" />
          Search chats
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-2" data-lenis-prevent>
        <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-white/30">
          Recent
        </p>
        <ul className="space-y-0.5">
          {threads.map((thread) => (
            <li key={thread.id}>
              <button
                type="button"
                onClick={() => onSelectThread(thread.id)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  view === "chat" && activeThreadId === thread.id
                    ? "unify-nav-active text-white"
                    : "text-white/55 hover:bg-white/[0.05]"
                }`}
              >
                <span className="block truncate font-medium">{thread.title}</span>
                <span className="mt-0.5 block truncate text-[11px] text-white/35">
                  {thread.preview}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="my-3 border-t border-white/[0.06]" />

        <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-white/30">
          Preview scope
        </p>
        <p className="px-3 text-xs leading-relaxed text-white/35">
          Chat UI only. Platform connectors and account flows will plug in from
          separate task branches.
        </p>
      </div>

      <div className="border-t border-white/[0.06] p-3">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 rounded-lg px-2 py-2 text-left text-sm text-white/65 transition-colors hover:bg-white/[0.05]"
        >
          <span className="truncate font-medium">Acme Startup</span>
          <CaretDown weight="fill" size={14} className="shrink-0 text-white/35" />
        </button>
      </div>
    </aside>
  );
}
