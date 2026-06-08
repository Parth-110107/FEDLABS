import type { Metadata } from "next";
import { StandaloneChatApp } from "@/components/product/StandaloneChatApp";

export const metadata: Metadata = {
  title: "Unify Chat | FED Labs",
  description:
    "Standalone Unify chat workspace for drafting founder marketing campaigns with mock data.",
};

export default function ChatPage() {
  return <StandaloneChatApp />;
}
