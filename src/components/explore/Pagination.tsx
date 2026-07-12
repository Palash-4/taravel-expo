type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps): React.JSX.Element => {
  return (
    <div className="mt-14 flex justify-center gap-3">
      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index}
          onClick={() => onPageChange(index + 1)}
          className={`h-11 w-11 rounded-xl font-semibold transition ${
            currentPage === index + 1
              ? "bg-teal-600 text-white"
              : "bg-white shadow hover:bg-teal-100"
          }`}
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
};

export default Pagination;