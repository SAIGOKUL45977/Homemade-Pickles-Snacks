export type AuthSession = {
  user: {
    id: string;
    email: string;
    user_metadata?: {
      full_name?: string | null;
    };
  };
};

export type Product = {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
  in_stock: boolean;
  stock_quantity: number;
  created_at: string;
};

export type User = {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  address: string | null;
  city: string;
  pincode: string | null;
  created_at: string;
};

export type Order = {
  id: string;
  user_id: string;
  order_number: string;
  total_amount: number;
  status: string;
  delivery_slot: string | null;
  special_instructions: string | null;
  created_at: string;
  updated_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
  created_at: string;
};

export type DeliverySlot = {
  id: string;
  date: string;
  time_slot: string;
  max_capacity: number;
  current_bookings: number;
  is_available: boolean;
  created_at: string;
};
