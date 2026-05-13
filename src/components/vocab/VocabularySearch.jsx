import { useId, useState } from "react";

export default function VocabularySearch({
  value,
  onChange,
  resultCount,
  onSubmit,
  onSelectSuggestion,
  suggestions = [],
  className = "",
}) {
  const listboxId = useId();
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const hasQuery = value.trim().length > 0;
  const hasNoResults = hasQuery && resultCount === 0;
  const showSuggestions = isFocused && hasQuery && suggestions.length > 0;

  const handleKeyDown = (event) => {
    if (!showSuggestions && event.key === "Enter") {
      onSubmit?.();
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % suggestions.length);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) =>
        index <= 0 ? suggestions.length - 1 : index - 1,
      );
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      onSelectSuggestion?.(suggestions[activeIndex >= 0 ? activeIndex : 0]);
      return;
    }

    if (event.key === "Escape") {
      setIsFocused(false);
      setActiveIndex(-1);
    }
  };

  return (
    <div className={`vocabulary-search ${className}`}>
      <h1>Vocabulary</h1>
      <div className="vocabulary-search-field">
        <label className="vocabulary-search-box">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            aria-activedescendant={
              activeIndex >= 0 ? `${listboxId}-${activeIndex}` : undefined
            }
            aria-controls={showSuggestions ? listboxId : undefined}
            aria-expanded={showSuggestions}
            aria-autocomplete="list"
            autoComplete="off"
            role="combobox"
            value={value}
            onBlur={() => {
              setIsFocused(false);
              setActiveIndex(-1);
            }}
            onChange={(event) => {
              onChange(event.target.value);
              setActiveIndex(-1);
            }}
            onFocus={() => setIsFocused(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search vocabulary"
            type="search"
          />
        </label>

        {showSuggestions && (
          <div
            className="vocabulary-suggestions"
            id={listboxId}
            role="listbox"
          >
            {suggestions.map((word, index) => (
              <button
                aria-selected={activeIndex === index}
                className="vocabulary-suggestion"
                id={`${listboxId}-${index}`}
                key={`${word.id}-${word.en}`}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => onSelectSuggestion?.(word)}
                role="option"
                type="button"
              >
                <span>
                  <strong>{word.en}</strong>
                  <small>{word.pos}</small>
                </span>
                <em>{word.th.split(",")[0]}</em>
              </button>
            ))}
          </div>
        )}
      </div>
      {hasNoResults && <p className="vocabulary-search-empty">No vocabulary found</p>}
    </div>
  );
}
