import { useMemo, useRef, useState } from "react";
import SearchHeader from "../components/vocab/SearchHeader";
import WordLanding from "../components/vocab/WordLanding";
import WordDetail from "../components/vocab/WordDetail";
import { vocab } from "../data/vocab";

const alphabeticalVocab = [...vocab].sort((a, b) => {
  const wordOrder = a.en.localeCompare(b.en, "en", { sensitivity: "base" });

  if (wordOrder !== 0) {
    return wordOrder;
  }

  return a.pos.localeCompare(b.pos, "en", { sensitivity: "base" });
});

function getSuggestionRank(word, query) {
  const english = word.en.toLowerCase();

  if (english === query) {
    return 0;
  }

  if (english.startsWith(query)) {
    return 1;
  }

  if (english.includes(query)) {
    return 2;
  }

  if (word.th.includes(query)) {
    return 3;
  }

  return 4;
}

export default function VocabPage() {
  const [activeId, setActiveId] = useState(alphabeticalVocab[0]?.id ?? 0);
  const [search, setSearch] = useState("");
  const [flipped, setFlipped] = useState(false);
  const [view, setView] = useState("landing");
  const detailRef = useRef(null);

  const filteredWords = useMemo(() => {
    const query = search.trim().toLowerCase();

    return alphabeticalVocab.filter((word) => {
      const searchOk =
        !query ||
        word.en.toLowerCase().includes(query) ||
        word.th.includes(search.trim()) ||
        word.en_def.toLowerCase().includes(query);

      return searchOk;
    });
  }, [search]);

  const selectedWord =
    alphabeticalVocab.find((word) => word.id === activeId) ??
    alphabeticalVocab[0] ??
    null;

  const suggestedWords = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return [];
    }

    return [...filteredWords]
      .sort((a, b) => {
        const rankOrder = getSuggestionRank(a, query) - getSuggestionRank(b, query);

        if (rankOrder !== 0) {
          return rankOrder;
        }

        const wordOrder = a.en.localeCompare(b.en, "en", { sensitivity: "base" });

        if (wordOrder !== 0) {
          return wordOrder;
        }

        return a.pos.localeCompare(b.pos, "en", { sensitivity: "base" });
      })
      .slice(0, 8);
  }, [filteredWords, search]);

  const handleSelect = (id) => {
    setActiveId(id);
    setFlipped(false);
    setView("detail");
    detailRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setFlipped(false);
  };

  const handleSuggestionSelect = (word) => {
    setSearch(word.en);
    handleSelect(word.id);
  };

  return (
    <div className="vocab-page">
      <SearchHeader onHome={() => setView("landing")} />

      {view === "landing" ? (
        <WordLanding
          search={search}
          words={filteredWords}
          onSearchChange={handleSearchChange}
          onOpenWord={handleSelect}
          onSelectSuggestion={handleSuggestionSelect}
          suggestions={suggestedWords}
        />
      ) : (
        <div className="detail-page" ref={detailRef}>
          <WordDetail
            word={selectedWord}
            search={search}
            matchingWords={filteredWords}
            flipped={flipped}
            onFlip={() => setFlipped((value) => !value)}
            onSearchChange={handleSearchChange}
            onOpenWord={handleSelect}
            onSelectSuggestion={handleSuggestionSelect}
            suggestions={suggestedWords}
          />
        </div>
      )}
    </div>
  );
}
