interface Props {
  page: number;
  setPage: (page: number) => void;
  totalPages: number; // add total pages
}

export default function Pagination({ page, setPage, totalPages }: Props) {
  return (
    <div className="flex justify-center gap-4 mt-10">
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        className="px-6 py-2 border rounded-lg disabled:opacity-50"
      >
        Previous
      </button>

      <span className="px-4 py-2 font-semibold">
        {page} / {totalPages}
      </span>

      <button
        onClick={() => setPage(page + 1)}
        disabled={page === totalPages} // disable if last page
        className="px-6 py-2 border rounded-lg disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
