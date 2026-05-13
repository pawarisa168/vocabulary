import { useMemo, useState } from "react";
import WordIllustration from "./WordIllustration";

const folderByVariant = {
  card: "cards",
  detail: "detail",
};

function toImageSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function uniqueImages(paths) {
  return [...new Set(paths.flat().filter(Boolean))];
}

export default function VocabArtwork({ word, variant = "card" }) {
  const imageSources = useMemo(() => {
    const slug = word.imageSlug || toImageSlug(word.en);
    const folder = folderByVariant[variant] || folderByVariant.card;

    return uniqueImages([
      word.images?.[variant],
      word.images?.shared,
      `/vocab-images/${folder}/${slug}.webp`,
      `/vocab-images/shared/${slug}.webp`,
    ]);
  }, [variant, word.en, word.imageSlug, word.images]);

  return (
    <ArtworkImage
      key={`${variant}-${imageSources.join("|")}`}
      imageSources={imageSources}
      variant={variant}
      word={word}
    />
  );
}

function ArtworkImage({ imageSources, variant, word }) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const imageSrc = imageSources[sourceIndex];

  if (imageSrc) {
    return (
      <img
        className={`vocab-image vocab-image--${variant}`}
        decoding="async"
        fetchPriority={variant === "detail" ? "high" : "auto"}
        src={imageSrc}
        alt={word.imageAlt || `${word.en} vocabulary visual`}
        loading={variant === "card" ? "lazy" : "eager"}
        onError={() => setSourceIndex((currentIndex) => currentIndex + 1)}
      />
    );
  }

  return <WordIllustration word={word} compact={variant === "card"} />;
}
