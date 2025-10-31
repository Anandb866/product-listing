import "../css/pagination.css";
import { SIBLING_COUNT } from "../global.ts";

const Pagination = ({
  total,
  limit,
  currentPage,
  handlePagination,
}: {
  total: number;
  limit: number;
  currentPage: number;
  handlePagination: (page: number) => void;
}) => {
  const noOfPages = Math.ceil(total / limit);
  const upperLimit = currentPage + SIBLING_COUNT + 2;
  const lowerLimit = currentPage - SIBLING_COUNT + 2;
  return (
    <div className="pages">
      <button
        className="page"
        disabled={currentPage === 1}
        onClick={() => handlePagination(currentPage - 1)}
      >
        {"<<"}
      </button>
      {lowerLimit > 1 && <span>...</span>}
      {Array(noOfPages)
        .fill(0)
        .map(
          (_: number, index) =>
            index + 1 < upperLimit &&
            index + 1 > lowerLimit && (
              <button
                className="page"
                id={index + 1 === currentPage ? "active" : ""}
                key={index + 1}
                onClick={() => handlePagination(index + 1)}
              >
                {index + 1}
              </button>
            ),
        )}
      {upperLimit < noOfPages && <span>...</span>}
      <button
        className="page"
        disabled={currentPage === noOfPages}
        onClick={() => handlePagination(currentPage + 1)}
      >
        {">>"}
      </button>
    </div>
  );
};

export default Pagination;
