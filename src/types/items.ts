// Item/Product related types and interfaces for Tree & Plant Collection

export type ProductCategory = "tree" | "plant" | "gardening";

export type TreeType = 
  | "fruit-tree" 
  | "flowering-tree" 
  | "shade-tree" 
  | "ornamental" 
  | "medicinal" 
  | "indoor-plant" 
  | "outdoor-plant";

export interface Item {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: ProductCategory;
  
  // Tree/Plant-specific fields
  treeType?: TreeType;
  scientificName?: string;
  height?: string;
  sunlight?: "full-sun" | "partial-sun" | "shade";
  waterRequirement?: "low" | "medium" | "high";
  soilType?: string;
  bloomingSeason?: string;
  
  // Common fields
  tags?: string[];
  inStock: boolean;
  stockQuantity?: number;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
}

export interface CreateItemRequest {
  name: string;
  description: string;
  price: number;
  image: string;
  category: ProductCategory;
  
  // Tree/plant fields
  treeType?: TreeType;
  scientificName?: string;
  height?: string;
  sunlight?: "full-sun" | "partial-sun" | "shade";
  waterRequirement?: "low" | "medium" | "high";
  soilType?: string;
  bloomingSeason?: string;
  
  // Common optional fields
  tags?: string[];
  stockQuantity?: number;
}

export interface GetItemsResponse {
  items: Item[];
  total: number;
  page: number;
  limit: number;
  categories: ProductCategory[];
}

export interface GetItemResponse {
  item: Item;
}

export interface CreateItemResponse {
  item: Item;
  message: string;
}

export interface ItemFilters {
  category?: ProductCategory;
  treeType?: TreeType;
  priceRange?: {
    min: number;
    max: number;
  };
  inStock?: boolean;
  search?: string;
}

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}