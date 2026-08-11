"use client";

import { useState, useEffect, useRef } from "react";
import { getTranslator } from "@/lib/i18n";

/**
 * SpeakButton — reads `text` aloud using the Web Speech API.
 * Handles voice loading asynchronously via `onvoiceschanged`.
 *
 * @param {{ text: string, language: "en"|"te" }} props
 */
export default function SpeakButton({ text, language }) {
  const t = getTranslator(language);
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);
  const [voices, setVoices] = useState([]);
  const utteranceRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      setSupported(false);
      return;
    }

    const updateVoices = () => {
      try {
        const available = window.speechSynthesis.getVoices();
        setVoices(available);
      } catch (_) {}
    };

    updateVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }

    return () => {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    };
  }, []);

  const pickVoice = (langCode) => {
    try {
      const list = voices.length ? voices : (window.speechSynthesis?.getVoices() ?? []);
      if (!list.length) return null;

      const preferred =
        langCode === "te"
          ? ["te-IN", "te"]
          : ["en-IN", "en-GB", "en-US", "en"];

      for (const code of preferred) {
        const v = list.find((v) => v.lang.toLowerCase().startsWith(code.toLowerCase()));
        if (v) return v;
      }
      return null;
    } catch (_) {
      return null;
    }
  };

  const handleSpeak = () => {
    if (!supported || !text) return;

    try {
      if (speaking) {
        window.speechSynthesis.cancel();
        setSpeaking(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === "te" ? "te-IN" : "en-IN";
      utterance.rate = 0.9;

      const voice = pickVoice(language);
      if (voice) utterance.voice = voice;

      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);

      utteranceRef.current = utterance;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    } catch (_) {
      setSpeaking(false);
    }
  };

  if (!supported) {
    return (
      <p className="text-xs italic text-gray-400">{t("speakNoSupport")}</p>
    );
  }

  return (
    <button
      id="speak-btn"
      onClick={handleSpeak}
      className="btn-ghost flex items-center gap-2 text-sm"
      aria-label={speaking ? t("speakStop") : t("speak")}
    >
      {speaking ? t("speakStop") : t("speak")}
    </button>
  );
}
