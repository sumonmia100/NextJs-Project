"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Item } from "@/types";
import { itemService } from "@/services/itemService";

export default function ItemDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (params.id) {
      fetchItem(params.id as string);
    }
  }, [params.id]);

  const fetchItem = async (id: string) => {
    try {
      setLoading(true);
      setError("");
      const response = await itemService.fetchItemById(id);
      setItem(response.item);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch item");
    } finally {
      setLoading(false);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'tree': return '🌳';
      case 'plant': return '🪴';
      case 'gardening': return '🌱';
      default: return '🌿';
    }
  };

  const getSunlightIcon = (sunlight?: string) => {
    switch (sunlight) {
      case 'full-sun': return '☀️';
      case 'partial-sun': return '⛅';
      case 'shade': return '🌤️';
      default: return '';
    }
  };

  const getWaterIcon = (water?: string) => {
    switch (water) {
      case 'low': return '💧';
      case 'medium': return '💧💧';
      case 'high': return '💧💧💧';
      default: return '';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-96 bg-gray-200 rounded"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-12 bg-gray-200 rounded w-1/3"></div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌱</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Item Not Found
            </h1>
            <p className="text-gray-600 mb-6">
              {error || "The item you're looking for doesn't exist."}
            </p>
            <button
              onClick={() => router.push('/items')}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md transition-colors"
            >
              Back to Items
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li>
              <button
                onClick={() => router.push('/')}
                className="hover:text-green-600 transition-colors"
              >
                Home
              </button>
            </li>
            <li>/</li>
            <li>
              <button
                onClick={() => router.push('/items')}
                className="hover:text-green-600 transition-colors"
              >
                Items
              </button>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{item.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Section */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-96 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center relative">
              <div className="text-8xl">
                {getCategoryIcon(item.category)}
              </div>
              
              {/* Stock Status */}
              <div className="absolute top-4 right-4">
                {item.inStock ? (
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">
                    ✅ In Stock ({item.stockQuantity})
                  </span>
                ) : (
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm">
                    ❌ Out of Stock
                  </span>
                )}
              </div>

              {/* Category Badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-white bg-opacity-90 text-gray-700 px-3 py-1 rounded-full text-sm capitalize">
                  {getCategoryIcon(item.category)} {item.category}
                </span>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {item.name}
            </h1>

            {/* Scientific Name */}
            {item.scientificName && (
              <p className="text-lg text-gray-500 italic mb-4">
                {item.scientificName}
              </p>
            )}

            {/* Price */}
            <div className="text-3xl font-bold text-green-600 mb-6">
              ৳{item.price}
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>

            {/* Tree/Plant Specific Details */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Plant Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {item.treeType && (
                  <div className="flex items-center">
                    <span className="text-2xl mr-2">🌿</span>
                    <div>
                      <div className="font-medium">Type</div>
                      <div className="text-gray-600 capitalize">{item.treeType.replace('-', ' ')}</div>
                    </div>
                  </div>
                )}

                {item.height && (
                  <div className="flex items-center">
                    <span className="text-2xl mr-2">📏</span>
                    <div>
                      <div className="font-medium">Height</div>
                      <div className="text-gray-600">{item.height}</div>
                    </div>
                  </div>
                )}

                {item.sunlight && (
                  <div className="flex items-center">
                    <span className="text-2xl mr-2">{getSunlightIcon(item.sunlight)}</span>
                    <div>
                      <div className="font-medium">Sunlight</div>
                      <div className="text-gray-600 capitalize">{item.sunlight.replace('-', ' ')}</div>
                    </div>
                  </div>
                )}

                {item.waterRequirement && (
                  <div className="flex items-center">
                    <span className="text-2xl mr-2">{getWaterIcon(item.waterRequirement)}</span>
                    <div>
                      <div className="font-medium">Water Needs</div>
                      <div className="text-gray-600 capitalize">{item.waterRequirement}</div>
                    </div>
                  </div>
                )}

                {item.soilType && (
                  <div className="flex items-center">
                    <span className="text-2xl mr-2">🌱</span>
                    <div>
                      <div className="font-medium">Soil Type</div>
                      <div className="text-gray-600">{item.soilType}</div>
                    </div>
                  </div>
                )}

                {item.bloomingSeason && (
                  <div className="flex items-center">
                    <span className="text-2xl mr-2">🌺</span>
                    <div>
                      <div className="font-medium">Blooming Season</div>
                      <div className="text-gray-600">{item.bloomingSeason}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Tags */}
            {item.tags && item.tags.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                disabled={!item.inStock}
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 px-6 rounded-md font-semibold transition-colors"
              >
                {item.inStock ? '🛒 Add to Cart' : '❌ Out of Stock'}
              </button>
              <button
                onClick={() => router.push('/items')}
                className="flex-1 border border-green-600 text-green-600 hover:bg-green-50 py-3 px-6 rounded-md font-semibold transition-colors"
              >
                ← Back to Items
              </button>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}