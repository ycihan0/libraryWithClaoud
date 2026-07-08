"use client";

// Arama + türe göre filtre + sıralama kontrolleri.
// Değerler ve setter'lar üst bileşenden (page) gelir.
export default function SearchBar({
  query,
  setQuery,
  genre,
  setGenre,
  genres,
  sort,
  setSort,
}) {
  return (
    <div className="searchbar">
      <input
        type="text"
        className="input search-input"
        placeholder="Kitap adı veya yazar ara…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <select
        className="input"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        aria-label="Türe göre filtrele"
      >
        <option value="">Tüm Türler</option>
        {genres.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>

      <select
        className="input"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        aria-label="Sırala"
      >
        <option value="ad">Ada göre (A-Z)</option>
        <option value="yazar">Yazara göre (A-Z)</option>
      </select>
    </div>
  );
}
