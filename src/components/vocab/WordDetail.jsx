import ExamContextCard from "./ExamContextCard";
import PronounceButton from "./PronounceButton";
import VocabularySearch from "./VocabularySearch";
import VocabArtwork from "./VocabArtwork";

export default function WordDetail({
  word,
  search,
  matchingWords,
  flipped,
  onFlip,
  onSearchChange,
  onOpenWord,
  onSelectSuggestion,
  suggestions,
}) {
  if (!word) {
    return (
      <main className="word-detail word-detail--empty">
        <div>
          <h1>ไม่พบคำศัพท์</h1>
          <p>ลองล้างตัวกรองหรือค้นหาด้วยคำอื่นอีกครั้ง</p>
        </div>
      </main>
    );
  }

  const openFirstMatch = () => {
    if (matchingWords.length > 0) {
      onOpenWord(matchingWords[0].id);
    }
  };

  return (
    <main className="word-detail">
      <section className="detail-search-section">
        <VocabularySearch
          value={search}
          onChange={onSearchChange}
          resultCount={matchingWords.length}
          onSelectSuggestion={onSelectSuggestion}
          onSubmit={openFirstMatch}
          className="detail-search"
          suggestions={suggestions}
        />
      </section>

      <section className="detail-showcase">
        <article className="detail-word-card">
          <div className="detail-word-top">
            <span className="word-meta">
              {word.ph ? `${word.ph} · ${word.pos}` : word.pos}
            </span>
            <PronounceButton word={word.en} className="detail-pronounce" />
          </div>
          <h1>{word.en}</h1>
          <strong>{word.th}</strong>
          <p>{word.en_def}</p>
        </article>

        <button
          className={`illustration-card ${flipped ? "is-flipped" : ""}`}
          type="button"
          onClick={onFlip}
          aria-label={`${word.en} visual card`}
        >
          {flipped ? (
            <span className="translation-face">
              <strong>{word.th}</strong>
              <span>{word.en_def}</span>
            </span>
          ) : (
            <VocabArtwork word={word} variant="detail" />
          )}
        </button>
      </section>

      <section className="info-grid">
        <InfoCard title="Related Words">
          <p>
            <span>Synonyms: </span>
            {word.synonyms}
          </p>
          <p>
            <span>Antonyms: </span>
            {word.antonyms}
          </p>
        </InfoCard>
        <ExamContextCard word={word} />
      </section>
    </main>
  );
}

function InfoCard({ title, children }) {
  return (
    <article className="info-card">
      <h2>{title}</h2>
      {children}
    </article>
  );
}
