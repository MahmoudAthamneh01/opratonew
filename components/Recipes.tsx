import React, { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Search, 
  Plus, 
  Clock, 
  Users, 
  ChefHat, 
  Edit, 
  Eye, 
  Star,
  MoreHorizontal,
  Trash2,
  Copy,
  Share2,
  Download,
  Filter,
  SortAsc,
  BookOpen,
  Utensils,
  Timer,
  DollarSign,
  AlertCircle,
  X,
  Save,
  ArrowLeft,
  Camera
} from 'lucide-react';
import { PageType } from '../App';
import { useLanguage } from './LanguageContext';

interface Recipe {
  id: string;
  name: string;
  nameAr: string;
  category: string;
  categoryAr: string;
  prepTime: number; // in minutes
  cookTime: number; // in minutes
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  cost: number; // estimated cost
  rating: number;
  image: string;
  ingredients: Ingredient[];
  instructions: Instruction[];
  notes: string;
  notesAr: string;
  tags: string[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  nutritionalInfo?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

interface Ingredient {
  id: string;
  name: string;
  nameAr: string;
  quantity: number;
  unit: string;
  unitAr: string;
  cost?: number;
  notes?: string;
}

interface Instruction {
  id: string;
  step: number;
  description: string;
  descriptionAr: string;
  image?: string;
  time?: number; // time for this step in minutes
}

interface RecipesProps {
  onNavigate: (page: PageType) => void;
}

export function Recipes({ onNavigate }: RecipesProps) {
  const { isRTL, t } = useLanguage();

  // State management
  const [recipes, setRecipes] = useState<Recipe[]>([
    {
      id: '1',
      name: 'Classic Margherita Pizza',
      nameAr: 'بيتزا مارغريتا كلاسيكية',
      category: 'Main Course',
      categoryAr: 'الطبق الرئيسي',
      prepTime: 15,
      cookTime: 12,
      servings: 4,
      difficulty: 'medium',
      cost: 25.50,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&auto=format',
      ingredients: [
        { id: '1', name: 'Pizza Dough', nameAr: 'عجينة البيتزا', quantity: 1, unit: 'ball', unitAr: 'كرة', cost: 5.00 },
        { id: '2', name: 'Tomato Sauce', nameAr: 'صلصة الطماطم', quantity: 100, unit: 'ml', unitAr: 'مل', cost: 3.00 },
        { id: '3', name: 'Mozzarella Cheese', nameAr: 'جبنة موتزاريلا', quantity: 150, unit: 'g', unitAr: 'غ', cost: 12.00 },
        { id: '4', name: 'Fresh Basil', nameAr: 'ريحان طازج', quantity: 10, unit: 'leaves', unitAr: 'ورقة', cost: 2.50 },
        { id: '5', name: 'Olive Oil', nameAr: 'زيت الزيتون', quantity: 2, unit: 'tbsp', unitAr: 'ملعقة كبيرة', cost: 3.00 }
      ],
      instructions: [
        { id: '1', step: 1, description: 'Preheat oven to 250°C (482°F)', descriptionAr: 'سخن الفرن إلى 250 درجة مئوية', time: 2 },
        { id: '2', step: 2, description: 'Roll out pizza dough on floured surface', descriptionAr: 'افرد عجينة البيتزا على سطح مرشوش بالدقيق', time: 5 },
        { id: '3', step: 3, description: 'Spread tomato sauce evenly over base', descriptionAr: 'وزع صلصة الطماطم بالتساوي على القاعدة', time: 2 },
        { id: '4', step: 4, description: 'Add torn mozzarella and basil leaves', descriptionAr: 'أضف الموتزاريلا المقطعة وأوراق الريحان', time: 3 },
        { id: '5', step: 5, description: 'Drizzle with olive oil and bake for 10-12 minutes', descriptionAr: 'اسكب زيت الزيتون واخبز لمدة 10-12 دقيقة', time: 12 }
      ],
      notes: 'For best results, use a pizza stone if available',
      notesAr: 'للحصول على أفضل النتائج، استخدم حجر البيتزا إذا كان متوفراً',
      tags: ['vegetarian', 'italian', 'popular'],
      createdBy: 'Chef Mario',
      createdAt: '2024-01-15',
      updatedAt: '2024-01-20',
      isActive: true,
      nutritionalInfo: {
        calories: 285,
        protein: 12,
        carbs: 35,
        fat: 11
      }
    },
    {
      id: '2',
      name: 'Chicken Shawarma',
      nameAr: 'شاورما الدجاج',
      category: 'Main Course',
      categoryAr: 'الطبق الرئيسي',
      prepTime: 30,
      cookTime: 20,
      servings: 6,
      difficulty: 'medium',
      cost: 35.00,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&h=300&fit=crop&auto=format',
      ingredients: [
        { id: '1', name: 'Chicken Thighs', nameAr: 'فخذ دجاج', quantity: 1, unit: 'kg', unitAr: 'كيلو', cost: 15.00 },
        { id: '2', name: 'Yogurt', nameAr: 'زبادي', quantity: 200, unit: 'ml', unitAr: 'مل', cost: 3.00 },
        { id: '3', name: 'Garlic', nameAr: 'ثوم', quantity: 4, unit: 'cloves', unitAr: 'فص', cost: 1.00 },
        { id: '4', name: 'Lemon Juice', nameAr: 'عصير ليمون', quantity: 3, unit: 'tbsp', unitAr: 'ملعقة كبيرة', cost: 2.00 },
        { id: '5', name: 'Mixed Spices', nameAr: 'بهارات مشكلة', quantity: 2, unit: 'tsp', unitAr: 'ملعقة صغيرة', cost: 3.00 }
      ],
      instructions: [
        { id: '1', step: 1, description: 'Mix yogurt, garlic, lemon juice and spices', descriptionAr: 'اخلط الزبادي والثوم وعصير الليمون والبهارات', time: 5 },
        { id: '2', step: 2, description: 'Marinate chicken for at least 2 hours', descriptionAr: 'تبل الدجاج لمدة ساعتين على الأقل', time: 120 },
        { id: '3', step: 3, description: 'Cook chicken on high heat until golden', descriptionAr: 'اطبخ الدجاج على نار عالية حتى يصبح ذهبي اللون', time: 15 },
        { id: '4', step: 4, description: 'Rest for 5 minutes, then slice thinly', descriptionAr: 'اتركه يرتاح لمدة 5 دقائق، ثم اقطعه شرائح رفيعة', time: 5 }
      ],
      notes: 'Serve with pita bread, vegetables and garlic sauce',
      notesAr: 'يقدم مع خبز البيتا والخضار وصلصة الثوم',
      tags: ['middle-eastern', 'spicy', 'popular'],
      createdBy: 'Chef Ahmad',
      createdAt: '2024-01-10',
      updatedAt: '2024-01-18',
      isActive: true,
      nutritionalInfo: {
        calories: 320,
        protein: 28,
        carbs: 8,
        fat: 20
      }
    },
    {
      id: '3',
      name: 'Fresh Garden Salad',
      nameAr: 'سلطة الحديقة الطازجة',
      category: 'Appetizer',
      categoryAr: 'المقبلات',
      prepTime: 10,
      cookTime: 0,
      servings: 4,
      difficulty: 'easy',
      cost: 12.00,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&auto=format',
      ingredients: [
        { id: '1', name: 'Mixed Greens', nameAr: 'خضار ورقية مشكلة', quantity: 200, unit: 'g', unitAr: 'غ', cost: 4.00 },
        { id: '2', name: 'Cherry Tomatoes', nameAr: 'طماطم كرزية', quantity: 150, unit: 'g', unitAr: 'غ', cost: 3.00 },
        { id: '3', name: 'Cucumber', nameAr: 'خيار', quantity: 1, unit: 'piece', unitAr: 'حبة', cost: 2.00 },
        { id: '4', name: 'Red Onion', nameAr: 'بصل أحمر', quantity: 0.5, unit: 'piece', unitAr: 'حبة', cost: 1.50 },
        { id: '5', name: 'Olive Oil Dressing', nameAr: 'تتبيلة زيت الزيتون', quantity: 3, unit: 'tbsp', unitAr: 'ملعقة كبيرة', cost: 1.50 }
      ],
      instructions: [
        { id: '1', step: 1, description: 'Wash and dry all vegetables thoroughly', descriptionAr: 'اغسل وجفف جميع الخضار جيداً', time: 3 },
        { id: '2', step: 2, description: 'Chop vegetables into bite-sized pieces', descriptionAr: 'قطع الخضار إلى قطع صغيرة', time: 5 },
        { id: '3', step: 3, description: 'Mix all vegetables in a large bowl', descriptionAr: 'اخلط جميع الخضار في وعاء كبير', time: 2 },
        { id: '4', step: 4, description: 'Drizzle with dressing and toss gently', descriptionAr: 'اسكب التتبيلة وحرك بلطف', time: 1 }
      ],
      notes: 'Best served immediately after preparation',
      notesAr: 'يفضل تقديمه فور التحضير',
      tags: ['healthy', 'vegetarian', 'quick'],
      createdBy: 'Chef Sarah',
      createdAt: '2024-01-08',
      updatedAt: '2024-01-12',
      isActive: true,
      nutritionalInfo: {
        calories: 85,
        protein: 2,
        carbs: 8,
        fat: 5
      }
    },
    {
      id: '4',
      name: 'Chocolate Lava Cake',
      nameAr: 'كيك الشوكولاتة السائلة',
      category: 'Dessert',
      categoryAr: 'الحلويات',
      prepTime: 20,
      cookTime: 15,
      servings: 2,
      difficulty: 'hard',
      cost: 18.00,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop&auto=format',
      ingredients: [
        { id: '1', name: 'Dark Chocolate', nameAr: 'شوكولاتة داكنة', quantity: 100, unit: 'g', unitAr: 'غ', cost: 8.00 },
        { id: '2', name: 'Butter', nameAr: 'زبدة', quantity: 50, unit: 'g', unitAr: 'غ', cost: 3.00 },
        { id: '3', name: 'Eggs', nameAr: 'بيض', quantity: 2, unit: 'pieces', unitAr: 'حبة', cost: 2.00 },
        { id: '4', name: 'Sugar', nameAr: 'سكر', quantity: 30, unit: 'g', unitAr: 'غ', cost: 1.00 },
        { id: '5', name: 'Flour', nameAr: 'دقيق', quantity: 20, unit: 'g', unitAr: 'غ', cost: 0.50 }
      ],
      instructions: [
        { id: '1', step: 1, description: 'Preheat oven to 200°C and grease ramekins', descriptionAr: 'سخن الفرن إلى 200 درجة وادهن القوالب بالزبدة', time: 5 },
        { id: '2', step: 2, description: 'Melt chocolate and butter in double boiler', descriptionAr: 'اذب الشوكولاتة والزبدة في حمام مائي', time: 8 },
        { id: '3', step: 3, description: 'Whisk eggs and sugar until light and fluffy', descriptionAr: 'اخفق البيض والسكر حتى يصبح فاتح ورقيق', time: 5 },
        { id: '4', step: 4, description: 'Fold in chocolate mixture and flour gently', descriptionAr: 'أضف خليط الشوكولاتة والدقيق بحذر', time: 3 },
        { id: '5', step: 5, description: 'Bake for 12-15 minutes until edges are firm', descriptionAr: 'اخبز لمدة 12-15 دقيقة حتى تتماسك الأطراف', time: 15 }
      ],
      notes: 'Serve immediately with vanilla ice cream',
      notesAr: 'يقدم فوراً مع آيس كريم الفانيليا',
      tags: ['dessert', 'chocolate', 'special'],
      createdBy: 'Chef Maria',
      createdAt: '2024-01-05',
      updatedAt: '2024-01-15',
      isActive: true,
      nutritionalInfo: {
        calories: 420,
        protein: 8,
        carbs: 35,
        fat: 28
      }
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);

  // Initialize new recipe
  const initializeNewRecipe = (): Recipe => ({
    id: '',
    name: '',
    nameAr: '',
    category: 'Main Course',
    categoryAr: 'الطبق الرئيسي',
    prepTime: 30,
    cookTime: 30,
    servings: 4,
    difficulty: 'medium',
    cost: 0,
    rating: 0,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&auto=format',
    ingredients: [],
    instructions: [],
    notes: '',
    notesAr: '',
    tags: [],
    createdBy: isRTL ? 'سارة الأحمد' : 'Sarah Ahmed',
    createdAt: new Date().toISOString().split('T')[0],
    updatedAt: new Date().toISOString().split('T')[0],
    isActive: true
  });

  // Filter and sort recipes
  const filteredRecipes = recipes
    .filter(recipe => {
      const matchesSearch = searchTerm === '' || 
        recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.nameAr.includes(searchTerm) ||
        recipe.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = categoryFilter === 'all' || recipe.category === categoryFilter;
      const matchesDifficulty = difficultyFilter === 'all' || recipe.difficulty === difficultyFilter;
      
      return matchesSearch && matchesCategory && matchesDifficulty && recipe.isActive;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return isRTL ? a.nameAr.localeCompare(b.nameAr, 'ar') : a.name.localeCompare(b.name);
        case 'rating':
          return b.rating - a.rating;
        case 'prepTime':
          return a.prepTime - b.prepTime;
        case 'cost':
          return a.cost - b.cost;
        default:
          return 0;
      }
    });

  // Recipe management functions
  const handleViewRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setIsViewDialogOpen(true);
  };

  const handleEditRecipe = (recipe: Recipe) => {
    setEditingRecipe({ ...recipe });
    setIsEditDialogOpen(true);
  };

  const handleCreateRecipe = () => {
    setEditingRecipe(initializeNewRecipe());
    setIsCreateDialogOpen(true);
  };

  const handleSaveRecipe = () => {
    if (!editingRecipe) return;

    if (isCreateDialogOpen) {
      // Create new recipe
      const newRecipe = {
        ...editingRecipe,
        id: Date.now().toString(),
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      };
      setRecipes([...recipes, newRecipe]);
      setIsCreateDialogOpen(false);
    } else {
      // Update existing recipe
      const updatedRecipe = {
        ...editingRecipe,
        updatedAt: new Date().toISOString().split('T')[0]
      };
      setRecipes(recipes.map(r => r.id === updatedRecipe.id ? updatedRecipe : r));
      setIsEditDialogOpen(false);
    }
    setEditingRecipe(null);
  };

  const handleDuplicateRecipe = (recipe: Recipe) => {
    const duplicatedRecipe = {
      ...recipe,
      id: Date.now().toString(),
      name: `Copy of ${recipe.name}`,
      nameAr: `نسخة من ${recipe.nameAr}`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };
    setRecipes([...recipes, duplicatedRecipe]);
  };

  const handleDeleteRecipe = (recipeId: string) => {
    if (confirm(isRTL ? 'هل أنت متأكد من حذف هذه الوصفة؟' : 'Are you sure you want to delete this recipe?')) {
      setRecipes(recipes.map(r => r.id === recipeId ? { ...r, isActive: false } : r));
    }
  };

  const handleShareRecipe = (recipe: Recipe) => {
    // Implement sharing functionality
    console.log('Sharing recipe:', recipe.name);
    alert(isRTL ? 'تم نسخ رابط الوصفة' : 'Recipe link copied to clipboard');
  };

  const handleExportRecipe = (recipe: Recipe) => {
    // Implement export functionality
    console.log('Exporting recipe:', recipe.name);
    alert(isRTL ? 'تم تصدير الوصفة' : 'Recipe exported successfully');
  };

  // Ingredient and instruction management
  const addIngredient = () => {
    if (!editingRecipe) return;
    const newIngredient: Ingredient = {
      id: Date.now().toString(),
      name: '',
      nameAr: '',
      quantity: 1,
      unit: 'cup',
      unitAr: 'كوب'
    };
    setEditingRecipe({
      ...editingRecipe,
      ingredients: [...editingRecipe.ingredients, newIngredient]
    });
  };

  const updateIngredient = (index: number, field: keyof Ingredient, value: any) => {
    if (!editingRecipe) return;
    const updatedIngredients = [...editingRecipe.ingredients];
    updatedIngredients[index] = { ...updatedIngredients[index], [field]: value };
    setEditingRecipe({ ...editingRecipe, ingredients: updatedIngredients });
  };

  const removeIngredient = (index: number) => {
    if (!editingRecipe) return;
    const updatedIngredients = editingRecipe.ingredients.filter((_, i) => i !== index);
    setEditingRecipe({ ...editingRecipe, ingredients: updatedIngredients });
  };

  const addInstruction = () => {
    if (!editingRecipe) return;
    const newInstruction: Instruction = {
      id: Date.now().toString(),
      step: editingRecipe.instructions.length + 1,
      description: '',
      descriptionAr: ''
    };
    setEditingRecipe({
      ...editingRecipe,
      instructions: [...editingRecipe.instructions, newInstruction]
    });
  };

  const updateInstruction = (index: number, field: keyof Instruction, value: any) => {
    if (!editingRecipe) return;
    const updatedInstructions = [...editingRecipe.instructions];
    updatedInstructions[index] = { ...updatedInstructions[index], [field]: value };
    setEditingRecipe({ ...editingRecipe, instructions: updatedInstructions });
  };

  const removeInstruction = (index: number) => {
    if (!editingRecipe) return;
    const updatedInstructions = editingRecipe.instructions
      .filter((_, i) => i !== index)
      .map((inst, i) => ({ ...inst, step: i + 1 }));
    setEditingRecipe({ ...editingRecipe, instructions: updatedInstructions });
  };

  // Utility functions
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    const labels = {
      easy: { en: 'Easy', ar: 'سهل' },
      medium: { en: 'Medium', ar: 'متوسط' },
      hard: { en: 'Hard', ar: 'صعب' }
    };
    return labels[difficulty as keyof typeof labels]?.[isRTL ? 'ar' : 'en'] || difficulty;
  };

  const formatTime = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes} ${isRTL ? 'دقيقة' : 'min'}`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}${isRTL ? 'س' : 'h'} ${remainingMinutes}${isRTL ? 'د' : 'm'}`;
  };

  const formatCurrency = (amount: number) => {
    return isRTL ? `${amount.toFixed(2)} ر.س` : `$${amount.toFixed(2)}`;
  };

  return (
    <div className={`container mx-auto p-6 max-w-7xl ${isRTL ? 'rtl:text-right' : ''}`}>
      {/* Header */}
      <div className={`flex items-center justify-between mb-8 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
        <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-4' : 'space-x-4'}`}>
          <ChefHat className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">{isRTL ? 'الوصفات' : 'Recipes'}</h1>
            <p className="text-muted-foreground">
              {isRTL ? 'إدارة وصفات المطعم والمكونات' : 'Manage restaurant recipes and ingredients'}
            </p>
          </div>
        </div>
        <Button onClick={handleCreateRecipe} className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
          <Plus className="h-4 w-4" />
          <span>{isRTL ? 'وصفة جديدة' : 'New Recipe'}</span>
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="p-6 mb-6">
        <div className={`grid grid-cols-1 md:grid-cols-5 gap-4 ${isRTL ? 'rtl:text-right' : ''}`}>
          <div className="md:col-span-2">
            <div className="relative">
              <Search className={`absolute top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground ${
                isRTL ? 'right-3' : 'left-3'
              }`} />
              <Input
                placeholder={isRTL ? 'البحث في الوصفات...' : 'Search recipes...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'}
                dir={isRTL ? 'rtl' : 'ltr'}
              />
            </div>
          </div>
          
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger>
              <SelectValue placeholder={isRTL ? 'جميع الفئات' : 'All Categories'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{isRTL ? 'جميع الفئات' : 'All Categories'}</SelectItem>
              <SelectItem value="Main Course">{isRTL ? 'الطبق الرئيسي' : 'Main Course'}</SelectItem>
              <SelectItem value="Appetizer">{isRTL ? 'المقبلات' : 'Appetizer'}</SelectItem>
              <SelectItem value="Dessert">{isRTL ? 'الحلويات' : 'Dessert'}</SelectItem>
              <SelectItem value="Beverage">{isRTL ? 'المشروبات' : 'Beverage'}</SelectItem>
            </SelectContent>
          </Select>

          <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
            <SelectTrigger>
              <SelectValue placeholder={isRTL ? 'جميع المستويات' : 'All Difficulty'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{isRTL ? 'جميع المستويات' : 'All Difficulty'}</SelectItem>
              <SelectItem value="easy">{isRTL ? 'سهل' : 'Easy'}</SelectItem>
              <SelectItem value="medium">{isRTL ? 'متوسط' : 'Medium'}</SelectItem>
              <SelectItem value="hard">{isRTL ? 'صعب' : 'Hard'}</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger>
              <SelectValue placeholder={isRTL ? 'ترتيب حسب' : 'Sort by'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">{isRTL ? 'الاسم' : 'Name'}</SelectItem>
              <SelectItem value="rating">{isRTL ? 'التقييم' : 'Rating'}</SelectItem>
              <SelectItem value="prepTime">{isRTL ? 'وقت التحضير' : 'Prep Time'}</SelectItem>
              <SelectItem value="cost">{isRTL ? 'التكلفة' : 'Cost'}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Recipe Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card className="p-6">
          <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
            <div className={isRTL ? 'rtl:text-right' : ''}>
              <p className="text-sm font-medium text-muted-foreground">
                {isRTL ? 'إجمالي الوصفات' : 'Total Recipes'}
              </p>
              <p className="text-2xl font-bold">{recipes.filter(r => r.isActive).length}</p>
            </div>
            <BookOpen className="h-8 w-8 text-muted-foreground" />
          </div>
        </Card>
        
        <Card className="p-6">
          <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
            <div className={isRTL ? 'rtl:text-right' : ''}>
              <p className="text-sm font-medium text-muted-foreground">
                {isRTL ? 'متوسط التقييم' : 'Average Rating'}
              </p>
              <p className="text-2xl font-bold">
                {(recipes.reduce((acc, r) => acc + r.rating, 0) / recipes.length).toFixed(1)}
              </p>
            </div>
            <Star className="h-8 w-8 text-muted-foreground" />
          </div>
        </Card>
        
        <Card className="p-6">
          <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
            <div className={isRTL ? 'rtl:text-right' : ''}>
              <p className="text-sm font-medium text-muted-foreground">
                {isRTL ? 'متوسط التحضير' : 'Avg Prep Time'}
              </p>
              <p className="text-2xl font-bold">
                {Math.round(recipes.reduce((acc, r) => acc + r.prepTime, 0) / recipes.length)} {isRTL ? 'د' : 'm'}
              </p>
            </div>
            <Timer className="h-8 w-8 text-muted-foreground" />
          </div>
        </Card>
        
        <Card className="p-6">
          <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
            <div className={isRTL ? 'rtl:text-right' : ''}>
              <p className="text-sm font-medium text-muted-foreground">
                {isRTL ? 'متوسط التكلفة' : 'Avg Cost'}
              </p>
              <p className="text-2xl font-bold">
                {formatCurrency(recipes.reduce((acc, r) => acc + r.cost, 0) / recipes.length)}
              </p>
            </div>
            <DollarSign className="h-8 w-8 text-muted-foreground" />
          </div>
        </Card>
      </div>

      {/* Recipes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe) => (
          <Card key={recipe.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video relative">
              <ImageWithFallback
                src={recipe.image}
                alt={isRTL ? recipe.nameAr : recipe.name}
                className="w-full h-full object-cover"
              />
              <div className={`absolute top-4 ${isRTL ? 'right-4' : 'left-4'}`}>
                <Badge className={getDifficultyColor(recipe.difficulty)}>
                  {getDifficultyLabel(recipe.difficulty)}
                </Badge>
              </div>
              <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'}`}>
                <div className="bg-black/70 text-white px-2 py-1 rounded text-sm flex items-center space-x-1">
                  <Star className="h-3 w-3 fill-current" />
                  <span>{recipe.rating}</span>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-2 line-clamp-1">
                {isRTL ? recipe.nameAr : recipe.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {isRTL ? recipe.categoryAr : recipe.category}
              </p>
              
              <div className={`flex items-center justify-between text-sm text-muted-foreground mb-4 ${
                isRTL ? 'rtl:flex-row-reverse' : ''
              }`}>
                <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-1' : 'space-x-1'}`}>
                  <Clock className="h-4 w-4" />
                  <span>{formatTime(recipe.prepTime + recipe.cookTime)}</span>
                </div>
                <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-1' : 'space-x-1'}`}>
                  <Users className="h-4 w-4" />
                  <span>{recipe.servings} {isRTL ? 'أشخاص' : 'servings'}</span>
                </div>
                <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-1' : 'space-x-1'}`}>
                  <DollarSign className="h-4 w-4" />
                  <span>{formatCurrency(recipe.cost)}</span>
                </div>
              </div>
              
              <div className={`flex items-center justify-between pt-4 border-t border-border ${
                isRTL ? 'rtl:flex-row-reverse' : ''
              }`}>
                <Button variant="outline" size="sm" onClick={() => handleViewRecipe(recipe)}>
                  <Eye className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  {isRTL ? 'عرض الوصفة' : 'View Recipe'}
                </Button>
                <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-1' : 'space-x-1'}`}>
                  <Button variant="ghost" size="sm" onClick={() => handleEditRecipe(recipe)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align={isRTL ? 'start' : 'end'}>
                      <DropdownMenuItem onClick={() => handleDuplicateRecipe(recipe)}>
                        <Copy className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                        {isRTL ? 'نسخ' : 'Duplicate'}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleShareRecipe(recipe)}>
                        <Share2 className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                        {isRTL ? 'مشاركة' : 'Share'}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleExportRecipe(recipe)}>
                        <Download className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                        {isRTL ? 'تصدير' : 'Export'}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        onClick={() => handleDeleteRecipe(recipe.id)}
                        className="text-red-600 focus:text-red-600"
                      >
                        <Trash2 className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                        {isRTL ? 'حذف' : 'Delete'}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recipe View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedRecipe && (
            <>
              <DialogHeader>
                <DialogTitle className={isRTL ? 'rtl:text-right' : ''}>
                  {isRTL ? selectedRecipe.nameAr : selectedRecipe.name}
                </DialogTitle>
                <DialogDescription>
                  {isRTL ? selectedRecipe.categoryAr : selectedRecipe.category}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Recipe Image */}
                <div className="aspect-video rounded-lg overflow-hidden">
                  <ImageWithFallback
                    src={selectedRecipe.image}
                    alt={isRTL ? selectedRecipe.nameAr : selectedRecipe.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Recipe Info */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className={`text-center ${isRTL ? 'rtl:text-right' : ''}`}>
                    <Clock className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">{isRTL ? 'التحضير' : 'Prep Time'}</p>
                    <p className="font-semibold">{formatTime(selectedRecipe.prepTime)}</p>
                  </div>
                  <div className={`text-center ${isRTL ? 'rtl:text-right' : ''}`}>
                    <Timer className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">{isRTL ? 'الطبخ' : 'Cook Time'}</p>
                    <p className="font-semibold">{formatTime(selectedRecipe.cookTime)}</p>
                  </div>
                  <div className={`text-center ${isRTL ? 'rtl:text-right' : ''}`}>
                    <Users className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">{isRTL ? 'الكمية' : 'Servings'}</p>
                    <p className="font-semibold">{selectedRecipe.servings} {isRTL ? 'أشخاص' : 'people'}</p>
                  </div>
                  <div className={`text-center ${isRTL ? 'rtl:text-right' : ''}`}>
                    <DollarSign className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">{isRTL ? 'التكلفة' : 'Cost'}</p>
                    <p className="font-semibold">{formatCurrency(selectedRecipe.cost)}</p>
                  </div>
                </div>
                
                <Separator />
                
                {/* Ingredients */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">{isRTL ? 'المكونات' : 'Ingredients'}</h3>
                  <div className="space-y-2">
                    {selectedRecipe.ingredients.map((ingredient, index) => (
                      <div key={index} className={`flex items-center justify-between p-3 bg-muted rounded-lg ${
                        isRTL ? 'rtl:flex-row-reverse' : ''
                      }`}>
                        <span className="font-medium">
                          {isRTL ? ingredient.nameAr : ingredient.name}
                        </span>
                        <span className="text-muted-foreground">
                          {ingredient.quantity} {isRTL ? ingredient.unitAr : ingredient.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Separator />
                
                {/* Instructions */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">{isRTL ? 'طريقة التحضير' : 'Instructions'}</h3>
                  <div className="space-y-4">
                    {selectedRecipe.instructions.map((instruction, index) => (
                      <div key={index} className={`flex ${isRTL ? 'rtl:space-x-reverse space-x-4' : 'space-x-4'}`}>
                        <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                          {instruction.step}
                        </div>
                        <div className="flex-1">
                          <p className={isRTL ? 'rtl:text-right' : ''}>
                            {isRTL ? instruction.descriptionAr : instruction.description}
                          </p>
                          {instruction.time && (
                            <p className="text-sm text-muted-foreground mt-1">
                              <Clock className="h-3 w-3 inline mr-1" />
                              {formatTime(instruction.time)}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Notes */}
                {(selectedRecipe.notes || selectedRecipe.notesAr) && (
                  <>
                    <Separator />
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{isRTL ? 'ملاحظات' : 'Notes'}</h3>
                      <p className={`text-muted-foreground ${isRTL ? 'rtl:text-right' : ''}`}>
                        {isRTL ? selectedRecipe.notesAr : selectedRecipe.notes}
                      </p>
                    </div>
                  </>
                )}
                
                {/* Nutritional Info */}
                {selectedRecipe.nutritionalInfo && (
                  <>
                    <Separator />
                    <div>
                      <h3 className="text-lg font-semibold mb-4">{isRTL ? 'المعلومات الغذائية' : 'Nutritional Information'}</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className={`text-center ${isRTL ? 'rtl:text-right' : ''}`}>
                          <p className="text-sm text-muted-foreground">{isRTL ? 'السعرات' : 'Calories'}</p>
                          <p className="font-semibold">{selectedRecipe.nutritionalInfo.calories}</p>
                        </div>
                        <div className={`text-center ${isRTL ? 'rtl:text-right' : ''}`}>
                          <p className="text-sm text-muted-foreground">{isRTL ? 'البروتين' : 'Protein'}</p>
                          <p className="font-semibold">{selectedRecipe.nutritionalInfo.protein}g</p>
                        </div>
                        <div className={`text-center ${isRTL ? 'rtl:text-right' : ''}`}>
                          <p className="text-sm text-muted-foreground">{isRTL ? 'الكربوهيدرات' : 'Carbs'}</p>
                          <p className="font-semibold">{selectedRecipe.nutritionalInfo.carbs}g</p>
                        </div>
                        <div className={`text-center ${isRTL ? 'rtl:text-right' : ''}`}>
                          <p className="text-sm text-muted-foreground">{isRTL ? 'الدهون' : 'Fat'}</p>
                          <p className="font-semibold">{selectedRecipe.nutritionalInfo.fat}g</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Recipe Edit/Create Dialog */}
      <Dialog open={isEditDialogOpen || isCreateDialogOpen} onOpenChange={(open) => {
        if (!open) {
          setIsEditDialogOpen(false);
          setIsCreateDialogOpen(false);
          setEditingRecipe(null);
        }
      }}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {editingRecipe && (
            <>
              <DialogHeader>
                <DialogTitle className={isRTL ? 'rtl:text-right' : ''}>
                  {isCreateDialogOpen ? (isRTL ? 'وصفة جديدة' : 'New Recipe') : (isRTL ? 'تحرير الوصفة' : 'Edit Recipe')}
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">{isRTL ? 'اسم الوصفة (إنجليزي)' : 'Recipe Name (English)'}</Label>
                    <Input
                      id="name"
                      value={editingRecipe.name}
                      onChange={(e) => setEditingRecipe({ ...editingRecipe, name: e.target.value })}
                      placeholder={isRTL ? 'اسم الوصفة بالإنجليزية' : 'Enter recipe name'}
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nameAr">{isRTL ? 'اسم الوصفة (عربي)' : 'Recipe Name (Arabic)'}</Label>
                    <Input
                      id="nameAr"
                      value={editingRecipe.nameAr}
                      onChange={(e) => setEditingRecipe({ ...editingRecipe, nameAr: e.target.value })}
                      placeholder={isRTL ? 'اسم الوصفة بالعربية' : 'Enter recipe name in Arabic'}
                      dir="rtl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">{isRTL ? 'الفئة' : 'Category'}</Label>
                    <Select value={editingRecipe.category} onValueChange={(value) => setEditingRecipe({ ...editingRecipe, category: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Main Course">{isRTL ? 'الطبق الرئيسي' : 'Main Course'}</SelectItem>
                        <SelectItem value="Appetizer">{isRTL ? 'المقبلات' : 'Appetizer'}</SelectItem>
                        <SelectItem value="Dessert">{isRTL ? 'الحلويات' : 'Dessert'}</SelectItem>
                        <SelectItem value="Beverage">{isRTL ? 'المشروبات' : 'Beverage'}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="difficulty">{isRTL ? 'مستوى الصعوبة' : 'Difficulty'}</Label>
                    <Select value={editingRecipe.difficulty} onValueChange={(value: 'easy' | 'medium' | 'hard') => setEditingRecipe({ ...editingRecipe, difficulty: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="easy">{isRTL ? 'سهل' : 'Easy'}</SelectItem>
                        <SelectItem value="medium">{isRTL ? 'متوسط' : 'Medium'}</SelectItem>
                        <SelectItem value="hard">{isRTL ? 'صعب' : 'Hard'}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="prepTime">{isRTL ? 'وقت التحضير (دقيقة)' : 'Prep Time (minutes)'}</Label>
                    <Input
                      id="prepTime"
                      type="number"
                      value={editingRecipe.prepTime}
                      onChange={(e) => setEditingRecipe({ ...editingRecipe, prepTime: parseInt(e.target.value) || 0 })}
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cookTime">{isRTL ? 'وقت الطبخ (دقيقة)' : 'Cook Time (minutes)'}</Label>
                    <Input
                      id="cookTime"
                      type="number"
                      value={editingRecipe.cookTime}
                      onChange={(e) => setEditingRecipe({ ...editingRecipe, cookTime: parseInt(e.target.value) || 0 })}
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="servings">{isRTL ? 'عدد الأشخاص' : 'Servings'}</Label>
                    <Input
                      id="servings"
                      type="number"
                      value={editingRecipe.servings}
                      onChange={(e) => setEditingRecipe({ ...editingRecipe, servings: parseInt(e.target.value) || 1 })}
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cost">{isRTL ? 'التكلفة المقدرة' : 'Estimated Cost'}</Label>
                    <Input
                      id="cost"
                      type="number"
                      step="0.01"
                      value={editingRecipe.cost}
                      onChange={(e) => setEditingRecipe({ ...editingRecipe, cost: parseFloat(e.target.value) || 0 })}
                      dir="ltr"
                    />
                  </div>
                </div>

                <Separator />

                {/* Ingredients */}
                <div>
                  <div className={`flex items-center justify-between mb-4 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                    <h3 className="text-lg font-semibold">{isRTL ? 'المكونات' : 'Ingredients'}</h3>
                    <Button variant="outline" size="sm" onClick={addIngredient}>
                      <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {isRTL ? 'إضافة مكون' : 'Add Ingredient'}
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {editingRecipe.ingredients.map((ingredient, index) => (
                      <div key={index} className={`grid grid-cols-1 md:grid-cols-6 gap-2 p-3 border rounded-lg ${
                        isRTL ? 'rtl:text-right' : ''
                      }`}>
                        <Input
                          placeholder={isRTL ? 'المكون (إنجليزي)' : 'Ingredient (English)'}
                          value={ingredient.name}
                          onChange={(e) => updateIngredient(index, 'name', e.target.value)}
                          dir="ltr"
                        />
                        <Input
                          placeholder={isRTL ? 'المكون (عربي)' : 'Ingredient (Arabic)'}
                          value={ingredient.nameAr}
                          onChange={(e) => updateIngredient(index, 'nameAr', e.target.value)}
                          dir="rtl"
                        />
                        <Input
                          type="number"
                          placeholder={isRTL ? 'الكمية' : 'Quantity'}
                          value={ingredient.quantity}
                          onChange={(e) => updateIngredient(index, 'quantity', parseFloat(e.target.value) || 0)}
                          dir="ltr"
                        />
                        <Input
                          placeholder={isRTL ? 'الوحدة (إنجليزي)' : 'Unit (English)'}
                          value={ingredient.unit}
                          onChange={(e) => updateIngredient(index, 'unit', e.target.value)}
                          dir="ltr"
                        />
                        <Input
                          placeholder={isRTL ? 'الوحدة (عربي)' : 'Unit (Arabic)'}
                          value={ingredient.unitAr}
                          onChange={(e) => updateIngredient(index, 'unitAr', e.target.value)}
                          dir="rtl"
                        />
                        <Button variant="ghost" size="sm" onClick={() => removeIngredient(index)}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Instructions */}
                <div>
                  <div className={`flex items-center justify-between mb-4 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                    <h3 className="text-lg font-semibold">{isRTL ? 'طريقة التحضير' : 'Instructions'}</h3>
                    <Button variant="outline" size="sm" onClick={addInstruction}>
                      <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {isRTL ? 'إضافة خطوة' : 'Add Step'}
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {editingRecipe.instructions.map((instruction, index) => (
                      <div key={index} className={`grid grid-cols-1 md:grid-cols-12 gap-2 p-3 border rounded-lg ${
                        isRTL ? 'rtl:text-right' : ''
                      }`}>
                        <div className="md:col-span-1 flex items-center justify-center">
                          <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                            {instruction.step}
                          </span>
                        </div>
                        <div className="md:col-span-4">
                          <Textarea
                            placeholder={isRTL ? 'الوصف (إنجليزي)' : 'Description (English)'}
                            value={instruction.description}
                            onChange={(e) => updateInstruction(index, 'description', e.target.value)}
                            rows={2}
                            dir="ltr"
                          />
                        </div>
                        <div className="md:col-span-4">
                          <Textarea
                            placeholder={isRTL ? 'الوصف (عربي)' : 'Description (Arabic)'}
                            value={instruction.descriptionAr}
                            onChange={(e) => updateInstruction(index, 'descriptionAr', e.target.value)}
                            rows={2}
                            dir="rtl"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <Input
                            type="number"
                            placeholder={isRTL ? 'الوقت (دقيقة)' : 'Time (min)'}
                            value={instruction.time || ''}
                            onChange={(e) => updateInstruction(index, 'time', parseInt(e.target.value) || undefined)}
                            dir="ltr"
                          />
                        </div>
                        <div className="md:col-span-1 flex items-center justify-center">
                          <Button variant="ghost" size="sm" onClick={() => removeInstruction(index)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Notes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="notes">{isRTL ? 'ملاحظات (إنجليزي)' : 'Notes (English)'}</Label>
                    <Textarea
                      id="notes"
                      value={editingRecipe.notes}
                      onChange={(e) => setEditingRecipe({ ...editingRecipe, notes: e.target.value })}
                      placeholder={isRTL ? 'أي ملاحظات إضافية' : 'Any additional notes'}
                      rows={3}
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notesAr">{isRTL ? 'ملاحظات (عربي)' : 'Notes (Arabic)'}</Label>
                    <Textarea
                      id="notesAr"
                      value={editingRecipe.notesAr}
                      onChange={(e) => setEditingRecipe({ ...editingRecipe, notesAr: e.target.value })}
                      placeholder={isRTL ? 'أي ملاحظات إضافية بالعربية' : 'Any additional notes in Arabic'}
                      rows={3}
                      dir="rtl"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className={`flex items-center justify-end space-x-4 pt-6 border-t ${
                  isRTL ? 'rtl:space-x-reverse rtl:flex-row-reverse' : ''
                }`}>
                  <Button variant="outline" onClick={() => {
                    setIsEditDialogOpen(false);
                    setIsCreateDialogOpen(false);
                    setEditingRecipe(null);
                  }}>
                    {isRTL ? 'إلغاء' : 'Cancel'}
                  </Button>
                  <Button onClick={handleSaveRecipe}>
                    <Save className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                    {isCreateDialogOpen ? (isRTL ? 'إنشاء الوصفة' : 'Create Recipe') : (isRTL ? 'حفظ التغييرات' : 'Save Changes')}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}