interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onChange: (page: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  onChange,
}: PaginationProps) => {
  return (
    <div className="pagination-bar">
      <button
        type="button"
        className="btn btn-reset"
        disabled={currentPage <= 1}
        onClick={() => onChange(Math.max(1, currentPage - 1))}
      >
        Previous
      </button>
      <span className="pagination-info">
        Page {currentPage} of {totalPages}
      </span>
      <button
        type="button"
        className="btn btn-apply"
        disabled={currentPage >= totalPages}
        onClick={() => onChange(Math.min(totalPages, currentPage + 1))}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
