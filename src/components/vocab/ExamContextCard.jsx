function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function getMentionForms(word) {
  const normalizedWord = word.toLowerCase().trim();

  if (normalizedWord.includes(" ")) {
    return [normalizedWord];
  }

  const forms = [
    normalizedWord,
    `${normalizedWord}s`,
    `${normalizedWord}es`,
  ];

  if (normalizedWord.endsWith("y")) {
    forms.push(`${normalizedWord.slice(0, -1)}ies`);
  }

  if (normalizedWord.endsWith("e")) {
    forms.push(`${normalizedWord}d`);
  } else {
    forms.push(`${normalizedWord}ed`);
  }

  return [...new Set(forms)].sort((a, b) => b.length - a.length);
}

function createMentionRegex(word) {
  const options = getMentionForms(word).map((form) =>
    escapeRegExp(form).replace(/\s+/g, "\\s+"),
  );

  return new RegExp(`\\b(${options.join("|")})\\b`, "i");
}

function HighlightedSentence({ sentence, word }) {
  const mentionRegex = createMentionRegex(word);
  const parts = sentence.split(mentionRegex);

  return parts.map((part, index) =>
    mentionRegex.test(part) ? (
      <mark key={`${part}-${index}`}>{part}</mark>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    ),
  );
}

export default function ExamContextCard({ word }) {
  const mentionsWord = createMentionRegex(word.en).test(word.sourceSentence);

  return (
    <article
      className={`info-card exam-context-card ${
        mentionsWord ? "" : "exam-context-card--choice"
      }`}
    >
      <h2>Exam Context</h2>

      {mentionsWord ? (
        <p className="context-sentence">
          <HighlightedSentence sentence={word.sourceSentence} word={word.en} />
        </p>
      ) : (
        <>
          <p className="context-note">
            This word was part of the same question set, but the sentence does
            not use <strong>{word.en}</strong> directly.
          </p>
          <p className="context-usage">
            Use <strong>{word.en}</strong> when the meaning is: {word.en_def}
          </p>
          <blockquote>{word.sourceSentence}</blockquote>
        </>
      )}
    </article>
  );
}
