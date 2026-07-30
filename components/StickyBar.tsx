"use client";

import { useEffect, useState } from "react";

const SHOW_AFTER_PX = 280;

export function StickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > SHOW_AFTER_PX);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("sticky-bar-visible", visible);
    return () => document.body.classList.remove("sticky-bar-visible");
  }, [visible]);

  return (
    <div
      className={`sticky-bar${visible ? " is-visible" : ""}`}
      aria-hidden={!visible}
    >
      <a
        className="btn btn-wa"
        href="https://wa.me/917592912300?text=Hi%2C%20I%20want%20to%20make%20a%20Will"
        target="_blank"
        rel="noopener"
        tabIndex={visible ? 0 : -1}
      >
        WhatsApp
      </a>
      <a
        className="btn btn-clay"
        href="#start"
        tabIndex={visible ? 0 : -1}
      >
        Book consultation
      </a>
    </div>
  );
}
