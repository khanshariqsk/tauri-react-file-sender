import { Search, X } from "lucide-react";

interface SearchInputProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export const SearchInput = ({
  placeholder = "Search...",
  value,
  onChange,
  className = "",
}: SearchInputProps) => {
  return (
    <div className={`relative my-2 ${className}`}>
      <Search
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-postman-primary/60"
      />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-12 pr-10 py-2 rounded-lg border border-postman-border bg-postman-backgroundLight placeholder-postman-primary focus:outline-none focus:ring-2 focus:ring-postman-primary transition"
        spellCheck={false}
        aria-label={placeholder}
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 hover:bg-postman-primaryLight transition"
          aria-label="Clear search"
          title="Clear search"
        >
          <X size={16} className="text-postman-primary" />
        </button>
      )}
    </div>
  );
};
