// أنواع المستخدم والمصادقة
export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role: number;
  email_verified_at?: string;
  created_at?: string;
  updated_at?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  phone?: string;
  address?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

// أنواع المنتجات
export interface Product {
  id: number;
  sku?: string;
  name: string;
  slug?: string;
  description?: string;
  price: number;
  tax?: number;
  compare_price?: number;
  cost_price?: number;
  weight?: number;
  quantity: number;
  dimensions?: {
    length?: number;
    width?: number;
    height?: number;
    unit?: string;
  };
  main_image?: string;
  details?: string;
  features?: string;
  category_id?: number;
  user_add_id?: number;
  created_at?: string;
  updated_at?: string;
  images?: ProductImage[];
  category?: Category;
}

export interface ProductImage {
  id: number;
  url: string;
  alt_text?: string;
  sort_order?: number;
  product_id?: number;
}

export interface ProductVariant {
  id: number;
  name: string;
  type: number; // 0: fixed, 1: percentage
  product_id: number;
  values?: VariantValue[];
}

export interface VariantValue {
  id: number;
  value: string;
  image_name?: string;
  color_name?: string;
  variant_id?: number;
  product_id?: number;
}

// أنواع الأقسام
export interface Category {
  id: number;
  name: string;
  slug: string;
  note?: string;
  image?: string;
  category_id?: number;
  parent?: Category;
  children?: Category[];
  products_count?: number;
}

// أنواع الطلبات
export interface Order {
  id: number;
  order_number: string;
  user_id: number;
  total_amount: number;
  payment_method: 'bank_transfer' | 'cod';
  status: 'pending' | 'processing' | 'shipped' | 'completed' | 'cancelled';
  payment_receipt?: string;
  shipping_address?: Address;
  billing_address?: Address;
  tracking_number?: string;
  tracking_url?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
  user?: User;
  items?: OrderItem[];
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  unit_price: number;
  subtotal: number;
  notes?: string;
  product?: Product;
}

export interface Address {
  name: string;
  phone: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state?: string;
  postal_code?: string;
  country: string;
}

// أنواع السلة
export interface CartItem extends Product {
  quantity: number;
}

export interface CartContextType {
  cartItems: CartItem[];
  cartTotal: number;
  cartCount: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

// أنواع API
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success?: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

// أنواع الفلاتر
export interface ProductFilters {
  category?: string | number;
  priceMin?: number;
  priceMax?: number;
  sort?: 'newest' | 'price_low' | 'price_high' | 'popular' | 'rating';
  search?: string;
  page?: number;
  limit?: number;
}
export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  phone?: string;
  address?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role: number;
  createdAt: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  isAdmin: boolean;
  users: User[];
}