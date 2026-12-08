import React from 'react';
import { Search, X } from 'lucide-react';

/**
 * Filter bar for the Products Catalogue supporting search, category, cuisine, format, and dietary filters.
 */
export default function ProductFilters({
  search,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedCuisine,
  onCuisineChange,
  selectedFormat,
  onFormatChange,
  selectedDietary,
  onDietaryChange,
  categories = [],
  cuisines = [],
  onClear,
  totalCount,
}) {
  const hasActiveFilters =
    search.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedCuisine !== 'all' ||
    selectedFormat !== 'all' ||
    selectedDietary !== 'all';

  return (
    <div className="border border-[#E5E0D8] bg-white p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:items-center lg:gap-3">
        {/* Search Input */}
        <div className="relative sm:col-span-2 lg:flex-[2]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5752]" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products, gravies, dishes..."
            aria-label="Search products"
            className="w-full rounded-[3px] border border-[#E5E0D8] bg-[#F7F5F0]/50 py-2 pl-9 pr-3 text-[13.5px] text-[#292725] focus:border-[#741B20] focus:bg-white focus:outline-none"
          />
        </div>

        {/* Category Filter */}
        <div className="lg:flex-[1.5]">
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            aria-label="Filter by category"
            className="w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] text-[#292725] focus:border-[#741B20] focus:outline-none"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Cuisine / Regional Filter */}
        <div className="lg:flex-1">
          <select
            value={selectedCuisine}
            onChange={(e) => onCuisineChange(e.target.value)}
            aria-label="Filter by cuisine or region"
            className="w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] text-[#292725] focus:border-[#741B20] focus:outline-none"
          >
            <option value="all">All Cuisines</option>
            {cuisines.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* RTE / RTC Filter */}
        <div className="lg:flex-1">
          <select
            value={selectedFormat}
            onChange={(e) => onFormatChange(e.target.value)}
            aria-label="Filter by RTE or RTC"
            className="w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] text-[#292725] focus:border-[#741B20] focus:outline-none"
          >
            <option value="all">All (RTE / RTC)</option>
            <option value="RTC">Ready-to-Cook (RTC)</option>
            <option value="RTE">Ready-to-Eat (RTE)</option>
          </select>
        </div>

        {/* Dietary Filter */}
        <div className="lg:flex-1">
          <select
            value={selectedDietary}
            onChange={(e) => onDietaryChange(e.target.value)}
            aria-label="Filter by Vegetarian or Jain"
            className="w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] text-[#292725] focus:border-[#741B20] focus:outline-none"
          >
            <option value="all">All Dietary</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Jain">Jain (No Onion/Garlic)</option>
          </select>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E0D8] pt-3 text-[12.5px] text-[#5C5752]">
        <span>
          Showing <strong className="font-semibold text-[#292725]">{totalCount}</strong>{' '}
          {totalCount === 1 ? 'product' : 'products'}
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 font-medium text-[#741B20] hover:underline cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
