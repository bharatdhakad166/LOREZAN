import { useState, useRef, useEffect } from "react";
import { Search, X, UserRound, ShoppingBag, Menu } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef(null);
  const searchRef = useRef(null);

  const navLinks = [
    "New Arrivals",
    "Women",
    "Men",
    "Collections",
    "Sale",
    "Contact",
  ];

  const handleSearch = () => {
    const query = searchQuery.trim();

    if (!query) return;

    console.log("Searching for:", query);

    // We'll connect this to the product search functionality later.
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        if (searchQuery.trim() === "") {
          setSearchOpen(false);
        }
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchQuery]);

  return (
    <header className="bg-[#F7F3EC] border-b border-[#e5dfd3]">
      <div className="max-w-[1500px] mx-auto px-6">
        <nav className="h-20 flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Logo */}
          <a href="/" className="flex items-center">
            <img
              src="/logowithtagline.webp"
              alt="LORÉZAN"
              className="w-36 h-20 object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs tracking-[0.22em] uppercase hover:text-[#A18B6B] transition"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-5">
            <div ref={searchRef} className="flex items-center">
              {/* Search Input */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  searchOpen
                    ? "w-32 sm:w-44 md:w-56 opacity-100 mr-2"
                    : "w-0 opacity-0 mr-0"
                }`}
              >
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && searchQuery.trim()) {
                      handleSearch();
                    }
                  }}
                  placeholder="Search for your style..."
                  className="w-full min-w-0 bg-transparent border-b border-[#A18B6B] py-2 text-sm outline-none placeholder:text-gray-400"
                />
              </div>

              {/* Clear Button */}
              {searchOpen && searchQuery.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    searchInputRef.current?.focus();
                  }}
                  className="mr-2 hover:text-[#A18B6B] transition shrink-0"
                  aria-label="Clear search"
                >
                  <X size={17} strokeWidth={1.5} />
                </button>
              )}

              {/* Search / Open Button */}
              <button
                type="button"
                onClick={() => {
                  if (searchOpen) {
                    if (searchQuery.trim()) {
                      handleSearch();
                    } else {
                      setSearchOpen(false);
                    }
                  } else {
                    setSearchOpen(true);
                  }
                }}
                className="hover:text-[#A18B6B] transition shrink-0"
                aria-label={searchOpen ? "Submit search" : "Open search"}
              >
                <Search size={19} strokeWidth={1.5} />
              </button>
            </div>

            <UserRound size={19} strokeWidth={1.5} />
            <ShoppingBag size={19} strokeWidth={1.5} />
          </div>
        </nav>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="lg:hidden py-5 border-t border-[#e5dfd3]">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-sm tracking-widest uppercase"
              >
                {link}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
