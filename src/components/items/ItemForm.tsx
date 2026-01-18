"use client";

import React, { useState } from "react";
import { CreateItemRequest } from "@/types";
import Swal from "sweetalert2";

interface ItemFormProps {
  onSubmit: (item: CreateItemRequest) => Promise<void>;
  loading: boolean;
  error?: string;
}

export default function ItemForm({ onSubmit, loading, error }: ItemFormProps) {
  const [formData, setFormData] = useState<CreateItemRequest>({
    name: "",
    description: "",
    price: 0,
    image: "",
    category: "tree",
    stockQuantity: 1,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim()) {
      await Swal.fire({
        title: '⚠️ Missing Information',
        text: 'Please enter a plant/tree name',
        icon: 'warning',
        confirmButtonText: 'OK',
        confirmButtonColor: '#f59e0b'
      });
      return;
    }
    
    if (!formData.description.trim()) {
      await Swal.fire({
        title: '⚠️ Missing Information',
        text: 'Please enter a description',
        icon: 'warning',
        confirmButtonText: 'OK',
        confirmButtonColor: '#f59e0b'
      });
      return;
    }
    
    if (formData.price <= 0) {
      await Swal.fire({
        title: '⚠️ Invalid Price',
        text: 'Please enter a valid price',
        icon: 'warning',
        confirmButtonText: 'OK',
        confirmButtonColor: '#f59e0b'
      });
      return;
    }

    try {
      await onSubmit(formData);
      
      // Show SweetAlert2 success message
      await Swal.fire({
        title: '🌱 Success!',
        text: `${formData.name} has been added to Tree Paradise!`,
        icon: 'success',
        confirmButtonText: 'Great!',
        confirmButtonColor: '#16a34a',
        background: '#f0fdf4',
        color: '#166534',
        timer: 3000,
        timerProgressBar: true
      });
      
      // Reset form
      setFormData({
        name: "",
        description: "",
        price: 0,
        image: "",
        category: "tree",
        stockQuantity: 1,
      });
    } catch {
      // Show SweetAlert2 error message
      await Swal.fire({
        title: '❌ Error!',
        text: 'Failed to add tree/plant. Please try again.',
        icon: 'error',
        confirmButtonText: 'Try Again',
        confirmButtonColor: '#dc2626',
        background: '#fef2f2',
        color: '#991b1b'
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">🌱 Add New Tree/Plant</h2>
        <p className="text-gray-600 mt-2">Add a new tree or plant to the Tree Paradise collection</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Plant/Tree Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="e.g., Mango Tree Sapling"
              disabled={loading}
              required
            />
          </div>

          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
              Price (৳) *
            </label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="450"
              disabled={loading}
              required
            />
          </div>
        </div>

        {/* Category and Type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              disabled={loading}
              required
            >
              <option value="tree">🌳 Tree</option>
              <option value="plant">🪴 Plant</option>
              <option value="gardening">🌱 Gardening</option>
            </select>
          </div>

          <div>
            <label htmlFor="treeType" className="block text-sm font-medium text-gray-700 mb-2">
              Tree/Plant Type
            </label>
            <select
              id="treeType"
              name="treeType"
              value={formData.treeType || ""}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              disabled={loading}
            >
              <option value="">Select Type</option>
              <option value="fruit-tree">🍎 Fruit Tree</option>
              <option value="flowering-tree">🌸 Flowering Tree</option>
              <option value="shade-tree">🌳 Shade Tree</option>
              <option value="medicinal">🌿 Medicinal Plant</option>
              <option value="indoor-plant">🏠 Indoor Plant</option>
              <option value="outdoor-plant">🌞 Outdoor Plant</option>
              <option value="ornamental">🎋 Ornamental</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholder="Describe the tree/plant, its benefits, care instructions, etc."
            disabled={loading}
            required
          />
        </div>

        {/* Plant Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="scientificName" className="block text-sm font-medium text-gray-700 mb-2">
              Scientific Name
            </label>
            <input
              type="text"
              id="scientificName"
              name="scientificName"
              value={formData.scientificName || ""}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="e.g., Mangifera indica"
              disabled={loading}
            />
          </div>

          <div>
            <label htmlFor="height" className="block text-sm font-medium text-gray-700 mb-2">
              Height
            </label>
            <input
              type="text"
              id="height"
              name="height"
              value={formData.height || ""}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="e.g., 2-3 feet (sapling)"
              disabled={loading}
            />
          </div>
        </div>

        {/* Care Requirements */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label htmlFor="sunlight" className="block text-sm font-medium text-gray-700 mb-2">
              Sunlight Requirement
            </label>
            <select
              id="sunlight"
              name="sunlight"
              value={formData.sunlight || ""}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              disabled={loading}
            >
              <option value="">Select Sunlight</option>
              <option value="full-sun">☀️ Full Sun</option>
              <option value="partial-sun">⛅ Partial Sun</option>
              <option value="shade">🌤️ Shade</option>
            </select>
          </div>

          <div>
            <label htmlFor="waterRequirement" className="block text-sm font-medium text-gray-700 mb-2">
              Water Requirement
            </label>
            <select
              id="waterRequirement"
              name="waterRequirement"
              value={formData.waterRequirement || ""}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              disabled={loading}
            >
              <option value="">Select Water Need</option>
              <option value="low">💧 Low</option>
              <option value="medium">💧💧 Medium</option>
              <option value="high">💧💧💧 High</option>
            </select>
          </div>

          <div>
            <label htmlFor="stockQuantity" className="block text-sm font-medium text-gray-700 mb-2">
              Stock Quantity
            </label>
            <input
              type="number"
              id="stockQuantity"
              name="stockQuantity"
              value={formData.stockQuantity}
              onChange={handleChange}
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              disabled={loading}
            />
          </div>
        </div>

        {/* Additional Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="soilType" className="block text-sm font-medium text-gray-700 mb-2">
              Soil Type
            </label>
            <input
              type="text"
              id="soilType"
              name="soilType"
              value={formData.soilType || ""}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="e.g., Well-drained loamy soil"
              disabled={loading}
            />
          </div>

          <div>
            <label htmlFor="bloomingSeason" className="block text-sm font-medium text-gray-700 mb-2">
              Blooming Season
            </label>
            <input
              type="text"
              id="bloomingSeason"
              name="bloomingSeason"
              value={formData.bloomingSeason || ""}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="e.g., February-March"
              disabled={loading}
            />
          </div>
        </div>

        {/* Tags */}
        <div>
          <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-2">
            Tags (comma-separated)
          </label>
          <input
            type="text"
            id="tags"
            name="tags"
            value={formData.tags?.join(", ") || ""}
            onChange={(e) => {
              const tags = e.target.value.split(",").map(tag => tag.trim()).filter(tag => tag);
              setFormData(prev => ({ ...prev, tags }));
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholder="e.g., fruit-tree, mango, bangladeshi"
            disabled={loading}
          />
        </div>

        {/* Image URL */}
        <div>
          <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
            Image URL
          </label>
          <input
            type="url"
            id="image"
            name="image"
            value={formData.image}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholder="https://example.com/tree-image.jpg"
            disabled={loading}
          />
        </div>

        {/* Error Display */}
        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-md">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 px-6 rounded-md font-semibold transition-colors"
          >
            {loading ? "Adding Tree/Plant..." : "🌱 Add Tree/Plant"}
          </button>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="flex-1 border border-green-600 text-green-600 hover:bg-green-50 py-3 px-6 rounded-md font-semibold transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}