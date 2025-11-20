import React, { useState } from 'react';
import image from "../../assets/images/Pop1.png";

// Component props: onSearch to update parent state, suggestions for dropdown
export default function Overview({ onSearch, suggestions }) {
    const [inputValue, setInputValue] = useState("");
    const [filteredSuggestions, setFilteredSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const handleInputChange = (event) => {
        const value = event.target.value;
        setInputValue(value);

        if (value.length > 1) {
            const filtered = suggestions.filter(suggestion =>
                suggestion.toLowerCase().includes(value.toLowerCase())
            );
            setFilteredSuggestions(filtered.slice(0, 5)); // Show max 5 suggestions
            setShowSuggestions(true);
        } else {
            setFilteredSuggestions([]);
            setShowSuggestions(false);
        }
    };

    const handleSelectSuggestion = (suggestion) => {
        setInputValue(suggestion);
        onSearch(suggestion); // Pass the selected value to the parent
        setShowSuggestions(false);
    };

    const handleKeyDown = (event) => {
      // Allow searching on Enter key press
      if (event.key === 'Enter') {
          onSearch(inputValue);
          setShowSuggestions(false);
      }
    };

    return (
      <section
        className="relative w-full h-[70vh] flex flex-col items-center justify-center bg-cover bg-center text-white"
        style={{
          backgroundImage: `url(${image})`,
          marginTop: "4.5rem", // ✅ adjusts for fixed navbar height
        }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            Wildlife Population Trends
          </h1>
          <p className="text-gray-200 mb-8 text-sm md:text-base max-w-2xl mx-auto">
            Explore global wildlife data — search by species, region, or year to discover patterns and conservation trends.
          </p>

          {/* Search Bar with Autocomplete */}
          <div className="flex justify-center relative">
            <input
              type="text"
              placeholder="🔍  Search species, region, or year..."
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onFocus={() => inputValue.length > 1 && setShowSuggestions(true)}
              className="bg-white w-[90%] md:w-[400px] p-3 rounded-full border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-md"
            />
             {/* Autocomplete Dropdown */}
            {showSuggestions && filteredSuggestions.length > 0 && (
                <ul className="absolute top-full mt-2 w-[90%] md:w-[400px] bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto z-20">
                    {filteredSuggestions.map((suggestion, index) => (
                        <li
                            key={index}
                            className="p-3 text-gray-800 hover:bg-green-100 cursor-pointer text-left"
                            onClick={() => handleSelectSuggestion(suggestion)}
                        >
                            {suggestion}
                        </li>
                    ))}
                </ul>
            )}
          </div>
        </div>
      </section>
    );
}