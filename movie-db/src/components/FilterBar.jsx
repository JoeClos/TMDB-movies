import React from "react";

const FilterBar = ({
  sortByDraft,
  minRatingDraft,
  genreFilterDraft,
  onChangeSort,
  onChangeRating,
  onChangeGenre,
  onApply,
  onReset,
  genreOptions,
}) => {
  return (
    <div className="filters-panel-content">
      <div className="landing-controls">
        <div className="control-group">
          <label>Sort by</label>
          <div className="pill-group">
            {[
              { id: "popularity", label: "Popularity" },
              { id: "rating", label: "Rating" },
              { id: "release_date", label: "Release date" },
              { id: "title", label: "Title (A–Z)" },
              { id: "title_desc", label: "Title (Z–A)" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={
                  "pill-button" + (sortByDraft === opt.id ? " pill-button--active" : "")
                }
                onClick={() => onChangeSort(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <div className="control-group">
          <label>Minimum rating</label>
          <div className="pill-group">
            {[
              { id: "all", label: "Any" },
              { id: "5", label: "5.0+" },
              { id: "7", label: "7.0+" },
              { id: "8", label: "8.0+" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={
                  "pill-button" +
                  (minRatingDraft === opt.id ? " pill-button--active" : "")
                }
                onClick={() => onChangeRating(opt.id)}
              >
                {opt.label}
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
                (genreFilterDraft === "all" ? " pill-button--active" : "")
              }
              onClick={() => onChangeGenre("all")}
            >
              Any
            </button>
            {genreOptions.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                className={
                  "pill-button" +
                  (String(genreFilterDraft) === String(id)
                    ? " pill-button--active"
                    : "")
                }
                onClick={() => onChangeGenre(String(id))}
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

export default FilterBar;

