"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ItemGrid from "@/components/items/ItemGrid";
import { Item, ProductCategory, TreeType } from "@/types";
import { itemService } from "@/services/itemService";

export default function ItemsPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "all">("all");
  const [selectedTreeType, setSelectedTreeType] = useState<TreeType | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchItems();
  }, [selectedCategory, selectedTreeType, searchQuery]);

  const fetchItems = async () => {
    try {
      setLoading(true);
      setError("");
      
      const filters: any = {};
      
      if (selectedCategory !== "all") {
        filters.category = selectedCategory;
      }
      
      if (selectedTreeType !== "all") {
        filters.treeType = selectedTreeType;
      }
      
      if (searchQuery.trim()) {
        filters.search = searchQuery.trim();
      }

      const response = await itemService.fetchItems(filters);
      setItems(response.items);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch items");
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (category: ProductCategory | "all") => {
    setSelectedCategory(category);
    if (category !== "tree" && category !== "plant") {
      setSelectedTreeType("all");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🌳 Tree Paradise Collection 🪴
          </h1>
          <p className="text-lg text-gray-600">
            Discover our curated selection of trees, plants, and gardening supplies
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Items
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search trees, plants..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value as ProductCategory | "all")}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="all">All Categories</option>
                <option value="tree">🌳 Trees</option>
                <option value="plant">🪴 Plants</option>
                <option value="gardening">🌱 Gardening</option>
              </select>
            </div>

            {/* Tree Type Filter (only show for trees/plants) */}
            {(selectedCategory === "tree" || selectedCategory === "plant" || selectedCategory === "all") && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tree/Plant Type
                </label>
                <select
                  value={selectedTreeType}
                  onChange={(e) => setSelectedTreeType(e.target.value as TreeType | "all")}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="all">All Types</option>
                  <option value="fruit-tree">🍎 Fruit Trees</option>
                  <option value="flowering-tree">🌸 Flowering Trees</option>
                  <option value="shade-tree">🌳 Shade Trees</option>
                  <option value="medicinal">🌿 Medicinal Plants</option>
                  <option value="indoor-plant">🏠 Indoor Plants</option>
                  <option value="outdoor-plant">🌞 Outdoor Plants</option>
                  <option value="ornamental">🎋 Ornamental</option>
                </select>
              </div>
            )}
          </div>

          {/* Quick Filter Buttons */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => {
                setSelectedCategory("tree");
                setSelectedTreeType("fruit-tree");
                setSearchQuery("");
              }}
              className="bg-green-100 hover:bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm transition-colors"
            >
              🍎 Fruit Trees
            </button>
            <button
              onClick={() => {
                setSelectedCategory("plant");
                setSelectedTreeType("medicinal");
                setSearchQuery("");
              }}
              className="bg-green-100 hover:bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm transition-colors"
            >
              🌿 Medicinal Plants
            </button>
            <button
              onClick={() => {
                setSelectedCategory("plant");
                setSelectedTreeType("indoor-plant");
                setSearchQuery("");
              }}
              className="bg-green-100 hover:bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm transition-colors"
            >
              🏠 Indoor Plants
            </button>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSelectedTreeType("all");
                setSearchQuery("");
              }}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Items Grid */}
        <ItemGrid items={items} loading={loading} error={error} />
      </main>
      
      <Footer />
    </div>
  );
}