// Item service functions for Tree & Plant Collection - Pure Tree Focus
import { 
  Item, 
  CreateItemRequest, 
  GetItemsResponse, 
  GetItemResponse, 
  CreateItemResponse,
  ItemFilters,
  ProductCategory 
} from '@/types';

// Load items from localStorage or use default mock data
const getStoredItems = (): Item[] => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('tree-paradise-items');
    if (stored) {
      try {
        const parsedItems = JSON.parse(stored) as Item[];
        // Convert date strings back to Date objects
        return parsedItems.map((item: Item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt)
        }));
      } catch (error) {
        console.error('Error parsing stored items:', error);
      }
    }
  }
  return DEFAULT_MOCK_ITEMS;
};

const saveItemsToStorage = (items: Item[]) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('tree-paradise-items', JSON.stringify(items));
  }
};

// Default mock data for tree-focused products
const DEFAULT_MOCK_ITEMS: Item[] = [
  {
    id: '1',
    name: 'Mango Tree Sapling (Himsagar)',
    description: 'Premium Himsagar mango tree sapling, known for its sweet and aromatic fruits. Perfect for home gardens in Bangladesh climate. This variety produces medium-sized, fiber-free mangoes with exceptional sweetness.',
    price: 450,
    image: '/images/mango-tree.jpg',
    category: 'tree' as ProductCategory,
    treeType: 'fruit-tree',
    scientificName: 'Mangifera indica',
    height: '2-3 feet (sapling)',
    sunlight: 'full-sun',
    waterRequirement: 'medium',
    soilType: 'Well-drained loamy soil',
    bloomingSeason: 'February-March',
    tags: ['fruit-tree', 'mango', 'himsagar', 'bangladeshi', 'sweet-fruit'],
    inStock: true,
    stockQuantity: 25,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'Jackfruit Tree Sapling',
    description: 'Native Bangladeshi jackfruit tree sapling. Produces large, nutritious fruits and provides excellent shade. Known as the national fruit of Bangladesh, this tree can grow up to 80 feet tall.',
    price: 380,
    image: '/images/jackfruit-tree.jpg',
    category: 'tree' as ProductCategory,
    treeType: 'fruit-tree',
    scientificName: 'Artocarpus heterophyllus',
    height: '3-4 feet (sapling)',
    sunlight: 'full-sun',
    waterRequirement: 'medium',
    soilType: 'Deep, well-drained soil',
    bloomingSeason: 'March-June',
    tags: ['fruit-tree', 'jackfruit', 'kathal', 'native', 'national-fruit'],
    inStock: true,
    stockQuantity: 18,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
  {
    id: '3',
    name: 'Neem Tree Sapling',
    description: 'Medicinal neem tree sapling with natural pest-repelling properties. Excellent for organic farming and traditional medicine. Every part of this tree has medicinal value and it purifies the air naturally.',
    price: 220,
    image: '/images/neem-tree.jpg',
    category: 'tree' as ProductCategory,
    treeType: 'medicinal',
    scientificName: 'Azadirachta indica',
    height: '2-3 feet (sapling)',
    sunlight: 'full-sun',
    waterRequirement: 'low',
    soilType: 'Any well-drained soil',
    bloomingSeason: 'March-May',
    tags: ['medicinal', 'neem', 'organic', 'pest-control', 'air-purifier'],
    inStock: true,
    stockQuantity: 35,
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
  },
  {
    id: '4',
    name: 'Rain Tree (Shirish)',
    description: 'Beautiful rain tree sapling, perfect for providing shade and ornamental beauty. Fast-growing and drought-resistant. The leaves fold during rain, giving it the name "Rain Tree".',
    price: 320,
    image: '/images/rain-tree.jpg',
    category: 'tree' as ProductCategory,
    treeType: 'shade-tree',
    scientificName: 'Samanea saman',
    height: '3-4 feet (sapling)',
    sunlight: 'full-sun',
    waterRequirement: 'low',
    soilType: 'Well-drained soil',
    bloomingSeason: 'April-July',
    tags: ['shade-tree', 'shirish', 'ornamental', 'fast-growing', 'drought-resistant'],
    inStock: true,
    stockQuantity: 22,
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08'),
  },
  {
    id: '5',
    name: 'Guava Tree Sapling (Thai Variety)',
    description: 'High-yield Thai guava tree sapling. Produces sweet, crispy fruits year-round. Disease-resistant variety that adapts well to Bangladesh climate and produces fruits within 2-3 years.',
    price: 280,
    image: '/images/guava-tree.jpg',
    category: 'tree' as ProductCategory,
    treeType: 'fruit-tree',
    scientificName: 'Psidium guajava',
    height: '2-3 feet (sapling)',
    sunlight: 'full-sun',
    waterRequirement: 'medium',
    soilType: 'Well-drained fertile soil',
    bloomingSeason: 'Year-round',
    tags: ['fruit-tree', 'guava', 'thai-variety', 'year-round', 'disease-resistant'],
    inStock: true,
    stockQuantity: 30,
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-14'),
  },
  {
    id: '6',
    name: 'Money Plant (Golden Pothos)',
    description: 'Popular indoor money plant with heart-shaped golden-green leaves. Excellent air purifier and easy to care for. Believed to bring good luck and prosperity to homes.',
    price: 150,
    image: '/images/money-plant.jpg',
    category: 'plant' as ProductCategory,
    treeType: 'indoor-plant',
    scientificName: 'Epipremnum aureum',
    height: '1-2 feet (trailing)',
    sunlight: 'partial-sun',
    waterRequirement: 'medium',
    soilType: 'Well-draining potting mix',
    tags: ['indoor-plant', 'money-plant', 'air-purifier', 'easy-care', 'good-luck'],
    inStock: true,
    stockQuantity: 45,
    createdAt: new Date('2024-01-16'),
    updatedAt: new Date('2024-01-16'),
  },
  {
    id: '7',
    name: 'Rose Plant (Red Hybrid)',
    description: 'Beautiful red hybrid rose plant with fragrant blooms. Perfect for garden decoration and gifting. Produces continuous blooms throughout the flowering season with proper care.',
    price: 180,
    image: '/images/rose-plant.jpg',
    category: 'plant' as ProductCategory,
    treeType: 'flowering-tree',
    scientificName: 'Rosa hybrid',
    height: '1-2 feet',
    sunlight: 'full-sun',
    waterRequirement: 'medium',
    soilType: 'Rich, well-drained soil',
    bloomingSeason: 'October-March',
    tags: ['flowering', 'rose', 'red', 'fragrant', 'decorative', 'gift-plant'],
    inStock: true,
    stockQuantity: 28,
    createdAt: new Date('2024-01-13'),
    updatedAt: new Date('2024-01-13'),
  },
  {
    id: '8',
    name: 'Tulsi Plant (Holy Basil)',
    description: 'Sacred tulsi plant with medicinal properties. Essential for traditional Bengali households and Ayurvedic medicine. Known for its immunity-boosting and stress-relieving properties.',
    price: 120,
    image: '/images/tulsi-plant.jpg',
    category: 'plant' as ProductCategory,
    treeType: 'medicinal',
    scientificName: 'Ocimum tenuiflorum',
    height: '1-1.5 feet',
    sunlight: 'full-sun',
    waterRequirement: 'medium',
    soilType: 'Well-drained fertile soil',
    bloomingSeason: 'July-September',
    tags: ['medicinal', 'tulsi', 'holy-basil', 'sacred', 'ayurvedic', 'immunity'],
    inStock: true,
    stockQuantity: 40,
    createdAt: new Date('2024-01-11'),
    updatedAt: new Date('2024-01-11'),
  },
  {
    id: '9',
    name: 'Coconut Tree Sapling',
    description: 'Dwarf coconut tree sapling perfect for home gardens. Produces coconuts within 3-4 years. This variety is suitable for smaller spaces and provides fresh coconut water and meat.',
    price: 520,
    image: '/images/coconut-tree.jpg',
    category: 'tree' as ProductCategory,
    treeType: 'fruit-tree',
    scientificName: 'Cocos nucifera',
    height: '3-4 feet (sapling)',
    sunlight: 'full-sun',
    waterRequirement: 'medium',
    soilType: 'Sandy, well-drained soil',
    bloomingSeason: 'Year-round',
    tags: ['fruit-tree', 'coconut', 'dwarf-variety', 'tropical', 'nutritious'],
    inStock: true,
    stockQuantity: 15,
    createdAt: new Date('2024-01-17'),
    updatedAt: new Date('2024-01-17'),
  },
  {
    id: '10',
    name: 'Lemon Tree Sapling',
    description: 'Productive lemon tree sapling that produces juicy, vitamin C rich lemons. Perfect for kitchen gardens and provides fresh lemons for cooking and health benefits.',
    price: 250,
    image: '/images/lemon-tree.jpg',
    category: 'tree' as ProductCategory,
    treeType: 'fruit-tree',
    scientificName: 'Citrus limon',
    height: '2-3 feet (sapling)',
    sunlight: 'full-sun',
    waterRequirement: 'medium',
    soilType: 'Well-drained, slightly acidic soil',
    bloomingSeason: 'March-May, September-November',
    tags: ['fruit-tree', 'lemon', 'citrus', 'vitamin-c', 'kitchen-garden'],
    inStock: true,
    stockQuantity: 32,
    createdAt: new Date('2024-01-18'),
    updatedAt: new Date('2024-01-18'),
  },
  {
    id: '11',
    name: 'Bamboo Plant (Lucky Bamboo)',
    description: 'Lucky bamboo plant for indoor decoration and positive energy. Easy to grow in water or soil. Believed to bring good fortune and prosperity according to Feng Shui.',
    price: 180,
    image: '/images/bamboo-plant.jpg',
    category: 'plant' as ProductCategory,
    treeType: 'indoor-plant',
    scientificName: 'Dracaena sanderiana',
    height: '1-2 feet',
    sunlight: 'partial-sun',
    waterRequirement: 'low',
    soilType: 'Water or well-draining soil',
    tags: ['indoor-plant', 'bamboo', 'lucky', 'feng-shui', 'easy-care', 'water-plant'],
    inStock: true,
    stockQuantity: 38,
    createdAt: new Date('2024-01-19'),
    updatedAt: new Date('2024-01-19'),
  },
  {
    id: '12',
    name: 'Aloe Vera Plant',
    description: 'Medicinal aloe vera plant with healing properties. Perfect for treating burns, cuts, and skin problems. Low maintenance succulent that thrives in Bangladesh climate.',
    price: 140,
    image: '/images/aloe-vera.jpg',
    category: 'plant' as ProductCategory,
    treeType: 'medicinal',
    scientificName: 'Aloe barbadensis',
    height: '1-1.5 feet',
    sunlight: 'full-sun',
    waterRequirement: 'low',
    soilType: 'Sandy, well-draining soil',
    tags: ['medicinal', 'aloe-vera', 'healing', 'succulent', 'low-maintenance', 'skin-care'],
    inStock: true,
    stockQuantity: 42,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20'),
  }
];

// Get current items (from localStorage or default)
let MOCK_TREE_ITEMS = getStoredItems();

// Service functions
export const itemService = {
  // Fetch all items with optional filters
  async fetchItems(filters?: ItemFilters): Promise<GetItemsResponse> {
    try {
      
      let filteredItems = [...MOCK_TREE_ITEMS];
      
      // Apply filters
      if (filters?.category) {
        filteredItems = filteredItems.filter(item => item.category === filters.category);
      }
      
      if (filters?.treeType) {
        filteredItems = filteredItems.filter(item => item.treeType === filters.treeType);
      }
      
      if (filters?.search) {
        const searchTerm = filters.search.toLowerCase();
        filteredItems = filteredItems.filter(item => 
          item.name.toLowerCase().includes(searchTerm) ||
          item.description.toLowerCase().includes(searchTerm) ||
          item.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
        );
      }
      
      if (filters?.priceRange) {
        filteredItems = filteredItems.filter(item => 
          item.price >= filters.priceRange!.min && 
          item.price <= filters.priceRange!.max
        );
      }
      
      if (filters?.inStock !== undefined) {
        filteredItems = filteredItems.filter(item => item.inStock === filters.inStock);
      }
      
      // Simulate API response
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
      
      return {
        items: filteredItems,
        total: filteredItems.length,
        page: 1,
        limit: 50,
        categories: ['tree', 'plant', 'gardening'] as ProductCategory[]
      };
    } catch (error) {
      console.error('Error fetching items:', error);
      throw error;
    }
  },

  // Fetch single item by ID
  async fetchItemById(id: string): Promise<GetItemResponse> {
    try {
      
      const item = MOCK_TREE_ITEMS.find(item => item.id === id);
      
      if (!item) {
        throw new Error('Item not found');
      }
      
      // Simulate API response
      await new Promise(resolve => setTimeout(resolve, 300));
      
      return { item };
    } catch (error) {
      console.error('Error fetching item:', error);
      throw error;
    }
  },

  // Create new item
  async createItem(itemData: CreateItemRequest): Promise<CreateItemResponse> {
    try {
  
      
      const newItem: Item = {
        id: Date.now().toString(),
        ...itemData,
        inStock: true,
        stockQuantity: itemData.stockQuantity || 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      // Add to mock data and save to localStorage
      MOCK_TREE_ITEMS.push(newItem);
      saveItemsToStorage(MOCK_TREE_ITEMS);
      
      // Simulate API response
      await new Promise(resolve => setTimeout(resolve, 800));
      
      return {
        item: newItem,
        message: 'Tree/Plant added successfully'
      };
    } catch (error) {
      console.error('Error creating item:', error);
      throw error;
    }
  },

  // Get items by category (tree-focused)
  async fetchTreeItems(): Promise<GetItemsResponse> {
    return this.fetchItems({ category: 'tree' });
  },

  // Get items by category (plant-focused)
  async fetchPlantItems(): Promise<GetItemsResponse> {
    return this.fetchItems({ category: 'plant' });
  },

  // Delete item
  async deleteItem(id: string): Promise<void> {
    try {
      const itemIndex = MOCK_TREE_ITEMS.findIndex(item => item.id === id);
      if (itemIndex === -1) {
        throw new Error('Item not found');
      }
      
      MOCK_TREE_ITEMS.splice(itemIndex, 1);
      saveItemsToStorage(MOCK_TREE_ITEMS);
      
      // Simulate API response
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error('Error deleting item:', error);
      throw error;
    }
  },

  // Clear all stored items (reset to default)
  clearStoredItems(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('tree-paradise-items');
      MOCK_TREE_ITEMS.length = 0;
      MOCK_TREE_ITEMS.push(...DEFAULT_MOCK_ITEMS);
    }
  },
};