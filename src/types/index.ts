export interface Pet {
  id: string;
  name: string;
  breed: string;
  price: number;
  imageUrl: string;
  age: number;
  description?: string;
}

export interface CartItem extends Pet {
  quantity: number;
}

export interface PetFormData {
  name: string;
  breed: string;
  age: number;
  price: number;
  imageUri?: string;
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';
