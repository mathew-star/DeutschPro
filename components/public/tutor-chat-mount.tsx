"use client";

import { useSyncExternalStore } from "react";
import { TutorChat } from "@/components/public/tutor-chat";

const subscribe = () => () => {};

/**
 * Mounts the tutor only in the browser. Where it shows depends on the pathname, and
 * Vercel re-renders the cached home page as "/index", which hides it in the server
 * HTML while the browser (at "/") shows it. That mismatch threw React hydration
 * error #418 on the home page. Rendering it after hydration keeps both sides equal.
 */
export function TutorChatMount() {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return mounted ? <TutorChat /> : null;
}
