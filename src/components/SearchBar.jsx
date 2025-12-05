// Barra de busqueda
const SearchBar = () => {
  return (
    <div className="flex justify-end">
      <div className="relative w-full max-w-xs">

        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.8"
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.65 5.65a7.5 7.5 0 0011 11z"
            />
          </svg>
        </span>

        
        <input
          type="text"
          placeholder="Search Student Name..."
          className="
            w-full
            pl-10
            pr-4
            py-2.5
            bg-white
            border
            border-gray-200
            rounded-lg
            shadow-sm
            text-gray-700
            placeholder-gray-400
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500
          "
        />
      </div>
    </div>
  );
};

export default SearchBar;
