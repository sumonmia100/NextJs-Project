"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ItemForm from "@/components/items/ItemForm";
import { CreateItemRequest } from "@/types";
import { itemService } from "@/services/itemService";

export default function AddItemPage() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, authLoading, router]);

  const handleSubmit = async (itemData: CreateItemRequest) => {
    try {
      setLoading(true);
      setError("");
      
      await itemService.createItem(itemData);
      
      // Redirect to items page after successful creation
      router.push("/items");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add tree/plant");
    } finally {
      setLoading(false);
    }
  };

  // Show loading while checking authentication
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌱</div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Show redirect message if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔒</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Authentication Required
            </h1>
            <p className="text-gray-600 mb-6">
              Please log in to add trees and plants to the collection.
            </p>
            <button
              onClick={() => router.push("/login")}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md transition-colors"
            >
              Go to Login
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
                Trees & Plants
              </button>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Add New Tree/Plant</li>
          </ol>
        </nav>

        <ItemForm 
          onSubmit={handleSubmit}
          loading={loading}
          error={error}
        />
      </main>
      
      <Footer />
    </div>
  );
}