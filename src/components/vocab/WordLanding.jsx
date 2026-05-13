import { useRef } from "react";
import PronounceButton from "./PronounceButton";
import VocabularySearch from "./VocabularySearch";
import VocabArtwork from "./VocabArtwork";

export default function WordLanding({
  search,
  words,
  onSearchChange,
  onOpenWord,
  onSelectSuggestion,
  suggestions,
}) {
  const carouselRef = useRef(null);

  const scrollCards = (direction) => {
    carouselRef.current?.scrollBy({
      left: direction * 420,
      behavior: "smooth",
    });
  };

  return (
    <main className="landing-page">
      <section className="landing-hero">
        <VocabularySearch
          value={search}
          onChange={onSearchChange}
          onSelectSuggestion={onSelectSuggestion}
          resultCount={words.length}
          suggestions={suggestions}
        />
      </section>

      <section className="word-carousel-section" aria-label="Vocabulary cards">
        <div className="carousel-heading">
          <div>
            <h2>{search ? `Search Results` : "All Vocabulary"}</h2>
            <span>{words.length} words · scroll horizontally</span>
          </div>
          <div className="carousel-controls" aria-label="Carousel controls">
            <button
              type="button"
              onClick={() => scrollCards(-1)}
              aria-label="Scroll left"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => scrollCards(1)}
              aria-label="Scroll right"
            >
              ›
            </button>
          </div>
        </div>

        {words.length > 0 && (
          <div className="word-carousel" ref={carouselRef} tabIndex={0}>
            {words.map((word) => (
              <article
                className="word-product-card"
                key={word.id}
              >
                <button
                  className="word-card-main"
                  type="button"
                  onClick={() => onOpenWord(word.id)}
                >
                  <span className="word-card-art" aria-hidden="true">
                    <VocabArtwork word={word} variant="card" />
                  </span>
                  <span className="word-card-copy">
                    <small>{word.pos}</small>
                    <strong>{word.en}</strong>
                    <em>{word.th.split(",")[0]}</em>
                    <span>{word.en_def}</span>
                  </span>
                </button>
                <PronounceButton
                  word={word.en}
                  className="word-card-pronounce"
                />
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
