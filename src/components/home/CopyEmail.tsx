"use client";

import { useEffect, useState } from "react";
import { email } from "@/data/contact";
import Icon from "@/components/Icon";

export default function CopyEmail() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      setMessage("Select the address to copy it manually.");
    }
  }

  return (
    <div className="copy-email">
      <button className="icon-button" onClick={copy} aria-label="Copy email address" title="Copy email address">
        <Icon name={message === "Copied" ? "check" : "copy"} />
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
