"use client";

import { UnifyApp } from "@/components/product/UnifyApp";

export function ChatSection() {
  return (
    <section
      id="chat"
      className="border-t border-border-glass bg-[#0b0d11] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="eyebrow text-text-muted">Unify Chat</p>
          <h2 className="mt-2 text-3xl font-bold text-text-primary sm:text-4xl">
            A focused chat workspace for founder marketing
          </h2>
          <div className="section-heading-line mt-4" />
          <p className="mt-4 text-lg leading-relaxed text-text-muted">
            This is the product chat surface: choose a thread, send a message,
            and use mock agent replies while backend and platform work happen in
            separate task branches.
          </p>
        </div>

        <UnifyApp className="h-[min(760px,82vh)] w-full" />
      </div>
    </section>
  );
}
