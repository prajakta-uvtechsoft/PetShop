## Pet Shop – React Native App

This is a simple **Pet Shop** mobile application built for the assignment brief.  
It lets users:

- Add pets for sale (with image upload and validation)
- View a random pet image from a public API
- Browse a pet listing and add pets to a shopping cart
- View, remove, and checkout items in the cart with a computed total

---

## 1. Platform & Requirements

- **Platform**: React Native CLI
- **Targets**: Android and iOS (tested primarily on Android)
- **Language**: TypeScript-flavoured React (TS config present; most files are `.tsx` / `.ts`)

### Prerequisites

- Node.js (see `package.json` `engines` – Node ≥ 22.11.0 recommended)
- React Native CLI environment set up:
  - Android Studio + Android SDK for Android
  - Xcode for iOS (on macOS)

---

## 2. Getting Started

Install dependencies:

```bash
npm install
```

Start Metro bundler:

```bash
npm start
```

Run on Android (device or emulator):

```bash
npm run android
```

Run on iOS (macOS only):

```bash
npm run ios
```

Lint:

```bash
npm run lint
```

Tests (Jest scaffold only):

```bash
npm test
```

---

## 3. Key Libraries Used

Runtime dependencies (`dependencies`):

- **`react-native` / `react`** – Core mobile framework and view layer.
- **`@react-navigation/native` + `@react-navigation/native-stack`** – Screen navigation and stack headers.
- **`zustand`** – Lightweight global state management:
  - `usePetStore` for form submission state + random image + pet list.
  - `useCartStore` for cart items, totals, and persistence.
- **`react-native-mmkv`** – Fast, persistent storage used by Zustand for the cart store.
- **`react-hook-form`** – Form state, validation rules, and error handling on the Add Pet screen.
- **`axios`** – HTTP client for calling the mock APIs.
- **`react-native-image-picker`** – Camera and gallery access for pet image upload.
- **`lucide-react-native`** – Simple, clean icon set (camera, image placeholder, trash icon).
- **`react-native-safe-area-context`** – Safe area handling for modern devices.
- **`react-native-screens`** – Optimised native navigation screens.
- **`react-native-svg`** – Required by the icon library.
- **`react-native-toast-message`** – Available for optional toast notifications (not heavily used).

Dev dependencies (`devDependencies`) are the usual React Native toolchain: Babel, Jest, ESLint, TypeScript, and React Native CLI configs.

---

## 4. Architecture Overview

The app is intentionally small but structured to reflect clean separation of concerns:

### 4.1 High-level Structure

- `App.tsx`
  - Wraps the app with `SafeAreaProvider` and sets a consistent `StatusBar`.
  - Renders `AppNavigator`.

- `src/navigation/AppNavigator.tsx`
  - Configures a **stack navigator** with three screens:
    - `Home` – Pet listing + random image + cart badge.
    - `AddPet` – Form for adding a pet for sale.
    - `Cart` – Shopping cart summary.

- `src/theme.ts`
  - Centralises colors, spacing, border radii, shadows, and typography.
  - Keeps the UI to **2–3 main colors** (primary blue, neutral background/surface, soft accent).

### 4.2 Screens

- `HomeScreen.tsx`
  - Shows:
    - Header with title and cart badge showing item count.
    - **Random Pet** card using `usePetStore.fetchRandomImage`.
    - **Available pets** list (card layout) driven from `usePetStore.pets`.
    - **Add to cart** buttons for each pet using `useCartStore.addToCart`, with a brief loader state.
  - “Add a pet for sale” button navigates to `AddPetScreen`.

- `AddPetScreen.tsx`
  - Uses `react-hook-form` with validation rules:
    - All fields required: name, breed, age, price.
    - Age and price must be positive numbers.
  - Uses `react-native-image-picker` for camera/gallery upload and shows a preview.
  - On submit:
    - Calls `usePetStore.submitPetDetails` (which posts to the mock API).
    - Adds a new `Pet` into the global `pets` list on success.
    - Shows loading state and success/error alerts.

- `CartScreen.tsx`
  - Reads cart data from `useCartStore`.
  - Renders cards with image, name, breed, price, quantity, and a delete icon.
  - Shows **Total Price** and a **Checkout** button in a fixed footer.
  - On checkout: clears the cart and shows a success alert.

### 4.3 State Management

- **`src/store/usePetStore.ts`**
  - State:
    - `pets`: array of pets shown on `HomeScreen` (seeded with three defaults + appended on new submissions).
    - `submissionStatus`, `submissionError`: for Add Pet form.
    - `randomImage`, `imageLoading`, `imageError`: for random image from API.
  - Actions:
    - `submitPetDetails(PetFormData)` – posts to mock API, handles loading/success/error, and updates `pets`.
    - `fetchRandomImage()` – fetches a random image from the Dog CEO API.
    - `setRandomImage(url)` and `resetFormState()`.

- **`src/store/useCartStore.ts`**
  - State:
    - `cart: CartItem[]` persisted using MMKV.
  - Actions:
    - `addToCart(pet)` – adds or increments quantity if already present.
    - `removeFromCart(petId)`, `clearCart()`.
    - `getTotalPrice()`, `getItemCount()`.

### 4.4 Types & Utilities

- `src/types/index.ts`
  - `Pet`, `CartItem`, `PetFormData`, and `LoadingState` type aliases.

- `src/utils/storage.ts`
  - Wraps `MMKV` and exposes a `StateStorage` for Zustand persistence.

---

## 5. Third-party APIs and Rationale

The app uses two public mock APIs:

1. **`https://reqres.in/api/users`**  
   - Purpose: Simulate **submitting pet details** to a backend.
   - Reason:
     - Simple, well-known mock API for POST requests.
     - No authentication required, which is ideal for assignments and demos.
     - Allows demonstrating request/response handling, loading states, and error handling without building a real backend.

2. **`https://dog.ceo/api/breeds/image/random`**  
   - Purpose: Fetch a **random pet image** displayed on the Home screen.
   - Reason:
     - Free, public, and specifically designed for dog images.
     - Easy JSON shape (`{ status, message }`) keeps API code concise.
     - Perfect for showcasing basic GET requests and dynamic UI updates.

These third-party APIs are intentionally used only for **mocking backend behaviour** and **providing realistic sample data**. All business logic, state management, and UI are implemented inside the app codebase.

---

## 6. Notes & Limitations

- The app is **not** wired to a real production backend; all network calls go to public mock APIs.
- Validation is handled with `react-hook-form` rules (without additional resolver packages) to keep the dependency footprint small.
- The project focuses on:
  - Clear **architecture and state management**,
  - Clean, **minimal UI** with a limited color palette,
  - Demonstrating the assignment requirements end-to-end.

