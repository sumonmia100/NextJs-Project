import React from "react";
import { Item } from "@/types";
import ItemCard from "./ItemCard";

interface ItemGridProps {
  items: Item[];
  loading: boolean;
  error?: string;
}

export default function ItemGrid({ items, loading, error }: ItemGridProps) {
  // Loading state
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
            <div className="h-48 bg-gray-200"></div>
            <div className="p-4 space-y-3">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              <div className="h-3 bg-gray-200 rounded w-full"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              <div className="h-8 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🌱</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Oops! Something went wrong
        </h3>
        <p className="text-gray-600 mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Empty state
  if (!items || items.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🌳</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          No items found
        </h3>
        <p className="text-gray-600 mb-6">
          We couldn't find any items matching your criteria. Try adjusting your filters or search terms.
        </p>
        <div className="space-y-2 text-sm text-gray-500">
          <p>💡 Try searching for:</p>
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            <span className="bg-gray-100 px-3 py-1 rounded-full">🌳 Trees</span>
            <span className="bg-gray-100 px-3 py-1 rounded-full">🪴 Plants</span>
            <span className="bg-gray-100 px-3 py-1 rounded-full">🍎 Fruit Trees</span>
            <span className="bg-gray-100 px-3 py-1 rounded-full">🌿 Medicinal Plants</span>
          </div>
        </div>
      </div>
    );
  }

  // Success state with items
  return (
    <div>
      {/* Results count */}
      <div className="mb-6 text-sm text-gray-600">
        Showing {items.length} item{items.length !== 1 ? 's' : ''}
      </div>

      {/* Items grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>

      {/* Category breakdown (if multiple categories) */}
      {items.length > 0 && (
        <div className="mt-8 p-4 bg-green-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Collection Summary:</h4>
          <div className="flex flex-wrap gap-4 text-sm">
            {Object.entries(
              items.reduce((acc, item) => {
                acc[item.category] = (acc[item.category] || 0) + 1;
                return acc;
              }, {} as Record<string, number>)
            ).map(([category, count]) => (
              <div key={category} className="flex items-center">
                <span className="mr-1">
                  {category === 'tree' && '🌳'}
                  {category === 'plant' && '🪴'}
                  {category === 'gardening' && '🌱'}
                </span>
                <span className="capitalize">{category}: {count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}