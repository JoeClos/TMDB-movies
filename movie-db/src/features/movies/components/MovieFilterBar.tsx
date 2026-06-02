import type { Genre } from "../types";
import type { MovieFilters, SortOption } from "../utils/filterMovies";

interface MovieFilterBarProps {
  filters: MovieFilters;
  genreOptions: Genre[];
  onChange: (filters: Partial<MovieFilters>) => void;
  onApply: () => void;
  onReset: () => void;
}

const sortOptions: { id: SortOption; label: string }[] = [
  { id: "popularity", label: "Popularity" },
  { id: "rating", label: "Rating" },
  { id: "release_date", label: "Release date" },
  { id: "title", label: "Title (A-Z)" },
  { id: "title_desc", label: "Title (Z-A)" },
];

const ratingOptions = [
  { id: "all", label: "Any" },
  { id: "5", label: "5.0+" },
  { id: "7", label: "7.0+" },
  { id: "8", label: "8.0+" },
];

const MovieFilterBar = ({
  filters,
  genreOptions,
  onChange,
  onApply,
  onReset,
}: MovieFilterBarProps) => {
  return (
    <div className="filters-panel-content">
      <div className="landing-controls">
        <div className="control-group">
          <label>Sort by</label>
          <div className="pill-group">
            {sortOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className={
                  "pill-button" +
                  (filters.sortBy === option.id ? " pill-button--active" : "")
                }
                onClick={() => onChange({ sortBy: option.id })}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <div className="control-group">
          <label>Minimum rating</label>
          <div className="pill-group">
            {ratingOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className={
                  "pill-button" +
                  (filters.minRating === option.id ? " pill-button--active" : "")
                }
                onClick={() => onChange({ minRating: option.id })}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <div className="control-group">
          <label>Genre</label>
          <div className="pill-group pill-group--scroll">
            <button
              type="button"
              className={
                "pill-button" +
                (filters.genreId === "all" ? " pill-button--active" : "")
              }
              onClick={() => onChange({ genreId: "all" })}
            >
              Any
            </button>
            {genreOptions.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                className={
                  "pill-button" +
                  (filters.genreId === String(id) ? " pill-button--active" : "")
                }
                onClick={() => onChange({ genreId: String(id) })}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-actions">
          <button type="button" className="btn btn-apply" onClick={onApply}>
            Apply
          </button>
          <button type="button" className="btn btn-reset" onClick={onReset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieFilterBar;
