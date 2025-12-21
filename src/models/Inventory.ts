export interface Category {
  id: number;
  name: string;
  created_at: Date;
  updated_at: Date;
}

export interface Item {
  id: number;
  category_id: number | null;
  name: string;
  price: number;
  image_id: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface ItemWithCategory extends Item {
  category_name: string;
}
