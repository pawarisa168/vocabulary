export default function PronounceButton({ word, className = "" }) {
  const speakWord = (event) => {
    event.stopPropagation();

    if (!("speechSynthesis" in window)) {
      return;
    }

    const utterance = new SpeechSynthesisUtterance(word);
    const voices = window.speechSynthesis.getVoices();
    const englishVoice =
      voices.find((voice) => voice.lang.toLowerCase().startsWith("en-us")) ||
      voices.find((voice) => voice.lang.toLowerCase().startsWith("en"));

    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.lang = englishVoice?.lang || "en-US";
    utterance.rate = 0.86;
    utterance.pitch = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      className={`pronounce-button ${className}`}
      type="button"
      onClick={speakWord}
      aria-label={`Pronounce ${word}`}
      title={`Pronounce ${word}`}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
      >
        <path d="M4 10v4h4l5 4V6l-5 4H4Z" />
        <path d="M16 9.2a4 4 0 0 1 0 5.6" />
        <path d="M18.8 6.4a8 8 0 0 1 0 11.2" />
      </svg>
      <span>Pronounce</span>
    </button>
  );
}
