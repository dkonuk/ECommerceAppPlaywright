export interface User {
    id: number;
    email: string;
    name: string;
    role: 'customer' | 'admin';
}

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    category_id: number;
    image_url: string;
    created_at?: string;
    updated_at?: string;
    avg_rating?: number;
    review_count?: number;
}

export interface Category {
    id: number;
    name: string;
    parent_id: number | null;
}

export interface CartItem {
    id: number;
    product_id: number;
    name: string;
    price: number;
    quantity: number;
    image_url: string;
    stock: number;
}

export interface Order {
    id: number;
    user_id: number;
    total: number;
    status: string;
    shipping_address: string;
    created_at: string;
    updated_at: string;
}

export interface OrderItem {
    id: number;
    order_id: number;
    product_id: number;
    quantity: number;
    price: number;
    name?: string;
}

export interface Review {
    id: number;
    product_id: number;
    user_id: number;
    rating: number;
    comment: string;
    user_name?: string;
    created_at?: string;
}

export interface Pagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export interface RegisterPayload {
    email: string;
    name: string;
    password: string;
}

export interface LoginPayload {
    email: string;
    password: string;
}

export interface AddCartItemPayload {
    product_id: number;
    quantity: number;
}

export interface UpdateCartItemPayload {
    quantity: number;
}

export interface CreateOrderPayload {
    shipping_address: string;
}

export interface CreateReviewPayload {
    rating: number;
    comment?: string;
}

export interface UpdateProfilePayload {
    name?: string;
    email?: string;
}

export interface ChangePasswordPayload {
    currentPassword: string;
    newPassword: string;
}

export interface SeedPayload {
    userCount?: number;
    productCount?: number;
    categoryCount?: number;
}

export type ProductQuery = {
    search?: string;
    category?: number | string;
    sortBy?: 'name' | 'price' | 'created_at' | 'stock';
    order?: 'asc' | 'desc';
    minPrice?: number;
    maxPrice?: number;
    page?: number;
    limit?: number;
};

export type OrderQuery = {
    page?: number;
    limit?: number;
};

export type ReviewQuery = {
    page?: number;
    limit?: number;
};

export interface AuthResponse {
    message: string;
    token: string;
    user: User;
}

export interface ProductsResponse {
    products: Product[];
    pagination: Pagination;
}

export interface ProductResponse {
    product: Product;
}

export interface CategoriesResponse {
    categories: Category[];
}

export interface CartResponse {
    items: CartItem[];
    total: number;
    itemCount: number;
}

export interface CreateOrderResponse {
    message: string;
    orderId: number;
    total: number;
}

export interface OrdersResponse {
    orders: Order[];
    pagination: Pagination;
}

export interface OrderResponse {
    order: Order & { items: OrderItem[] };
}

export interface ReviewsResponse {
    reviews: Review[];
}

export interface UserResponse {
    user: User;
}

export interface MessageResponse {
    message: string;
}