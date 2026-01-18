import Link from "next/link";
import { Item } from "@/types";

interface ItemCardProps {
  item: Item;
  onClick?: (itemId: string) => void;
}

export default function ItemCard({ item, onClick }: ItemCardProps) {
  const handleClick = () => {
    if (onClick) {
      onClick(item.id);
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

  const getTreeTypeIcon = (treeType?: string) => {
    switch (treeType) {
      case 'fruit-tree': return '🍎';
      case 'flowering-tree': return '🌸';
      case 'shade-tree': return '🌳';
      case 'medicinal': return '🌿';
      case 'indoor-plant': return '🏠';
      case 'outdoor-plant': return '🌞';
      default: return '';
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

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden h-full flex flex-col">
      {/* Image Section */}
      <div className="relative h-48 bg-linear-to-br from-green-100 to-green-200 flex items-center justify-center shrink-0">
        {/* Placeholder for actual image */}
        <div className="text-6xl">
          {getCategoryIcon(item.category)}
        </div>
        
        {/* Stock Status Badge */}
        <div className="absolute top-2 right-2">
          {item.inStock ? (
            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
              In Stock ({item.stockQuantity})
            </span>
          ) : (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              Out of Stock
            </span>
          )}
        </div>

        {/* Category Badge */}
        <div className="absolute top-2 left-2">
          <span className="bg-white bg-opacity-90 text-gray-700 text-xs px-2 py-1 rounded-full capitalize">
            {getCategoryIcon(item.category)} {item.category}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 flex flex-col grow">
        {/* Title and Price */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 flex-1">
            {item.name}
          </h3>
          <div className="text-right ml-2">
            <div className="text-xl font-bold text-green-600">
              ৳{item.price}
            </div>
          </div>
        </div>

        {/* Scientific Name (for trees/plants) */}
        {item.scientificName && (
          <p className="text-sm text-gray-500 italic mb-2">
            {item.scientificName}
          </p>
        )}

        {/* Description */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {item.description}
        </p>

        {/* Tree/Plant Specific Information */}
        <div className="space-y-2 mb-3 grow">
          {/* Tree Type */}
          {item.treeType && (
            <div className="flex items-center text-sm text-gray-600">
              <span className="mr-1">{getTreeTypeIcon(item.treeType)}</span>
              <span className="capitalize">{item.treeType.replace('-', ' ')}</span>
            </div>
          )}

          {/* Height */}
          {item.height && (
            <div className="flex items-center text-sm text-gray-600">
              <span className="mr-1">📏</span>
              <span>Height: {item.height}</span>
            </div>
          )}

          {/* Care Requirements */}
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            {item.sunlight && (
              <div className="flex items-center">
                <span className="mr-1">{getSunlightIcon(item.sunlight)}</span>
                <span className="capitalize">{item.sunlight.replace('-', ' ')}</span>
              </div>
            )}
            {item.waterRequirement && (
              <div className="flex items-center">
                <span className="mr-1">{getWaterIcon(item.waterRequirement)}</span>
                <span className="capitalize">{item.waterRequirement}</span>
              </div>
            )}
          </div>

          {/* Blooming Season */}
          {item.bloomingSeason && (
            <div className="flex items-center text-sm text-gray-600">
              <span className="mr-1">🌺</span>
              <span>Blooms: {item.bloomingSeason}</span>
            </div>
          )}
        </div>

        {/* Tags */}
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {item.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
            {item.tags.length > 3 && (
              <span className="text-gray-400 text-xs">
                +{item.tags.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Action Button - Always at bottom */}
        <div className="mt-auto">
          <Link
            href={`/items/${item.id}`}
            className="block w-full bg-green-600 hover:bg-green-700 text-white text-center py-2 px-4 rounded-md transition-colors duration-200 font-medium"
            onClick={handleClick}
          >
            🌱 View Plant Details
          </Link>
        </div>
      </div>
    </div>
  );
}