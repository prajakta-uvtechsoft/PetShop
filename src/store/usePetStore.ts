import { create } from 'zustand';
import axios, { AxiosError } from 'axios';
import { PetFormData, LoadingState, Pet } from '../types';

interface PetState {
  pets: Pet[];
  addLocalPet: (pet: Pet) => void;
  submissionStatus: LoadingState;
  submissionError: string | null;
  submitPetDetails: (data: PetFormData) => Promise<boolean>;

  randomImage: string | null;
  imageLoading: boolean;
  imageError: string | null;
  fetchRandomImage: () => Promise<void>;
  setRandomImage: (url: string) => void;
  resetFormState: () => void;
}

const initialPets: Pet[] = [
  {
    id: '1',
    name: 'Charlie',
    breed: 'Golden Retriever',
    age: 2,
    price: 350,
    imageUrl: 'https://images.dog.ceo/breeds/retriever-golden/n02099601_3009.jpg',
    description: 'Friendly and playful family dog.',
  },
  {
    id: '2',
    name: 'Luna',
    breed: 'Siberian Husky',
    age: 1,
    price: 420,
    imageUrl: 'https://images.dog.ceo/breeds/husky/n02110185_1469.jpg',
    description: 'High-energy companion that loves the outdoors.',
  },
  {
    id: '3',
    name: 'Milo',
    breed: 'Beagle',
    age: 3,
    price: 280,
    imageUrl: 'https://images.dog.ceo/breeds/beagle/n02088364_11136.jpg',
    description: 'Curious sniffer with a gentle temperament.',
  },
];

export const usePetStore = create<PetState>((set) => ({
  pets: initialPets,
  addLocalPet: (pet) =>
    set((state) => ({
      pets: [pet, ...state.pets],
    })),
  submissionStatus: 'idle',
  submissionError: null,
  randomImage: null,
  imageLoading: false,
  imageError: null,

  submitPetDetails: async (data) => {
    set({ submissionStatus: 'loading', submissionError: null });
    try {
      const response = await axios.post('https://reqres.in/api/users', data);
      console.log('Submission Response:', response.data);
      const newPet: Pet = {
        id: Date.now().toString(),
        name: data.name,
        breed: data.breed,
        age: data.age,
        price: data.price,
        imageUrl:
          data.imageUri ??
          'https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg',
      };

      set((state) => ({
        submissionStatus: 'success',
        submissionError: null,
        pets: [newPet, ...state.pets],
      }));
      return true;
    } catch (error: any) {
      if (axios.isAxiosError(error) && error.response?.status === 403) {
        console.warn('Received 403 from reqres mock API, treating as mocked success for demo.');
        const newPet: Pet = {
          id: Date.now().toString(),
          name: data.name,
          breed: data.breed,
          age: data.age,
          price: data.price,
          imageUrl:
            data.imageUri ??
            'https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg',
        };

        set((state) => ({
          submissionStatus: 'success',
          submissionError: null,
          pets: [newPet, ...state.pets],
        }));
        return true;
      }

      const message =
        (error as AxiosError)?.message ||
        (axios.isAxiosError(error) && error.response?.status
          ? `Request failed with status ${error.response.status}`
          : 'Failed to submit');

      console.error('Submission Error:', error);
      set({ submissionStatus: 'error', submissionError: message });
      return false;
    }
  },

  fetchRandomImage: async () => {
    set({ imageLoading: true, imageError: null });
    try {
      const response = await axios.get('https://dog.ceo/api/breeds/image/random');
      if (response.data.status === 'success') {
        set({ randomImage: response.data.message, imageLoading: false });
      } else {
        throw new Error('Failed to fetch image');
      }
    } catch (error: any) {
      set({ imageError: error.message || 'Failed to fetch image', imageLoading: false });
    }
  },
  
  setRandomImage: (url) => set({ randomImage: url }),

  resetFormState: () => set({ submissionStatus: 'idle', submissionError: null, randomImage: null }),
}));
