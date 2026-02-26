
import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, Language, Post, Category, UserRole, User } from './types';

const initialUsersState = {
  items: [
    { id: 'admin1', name: 'Super Admin', email: 'admin@nextgen.com', role: UserRole.ADMIN },
    { id: 'user1', name: 'John Doe', email: 'john@example.com', role: UserRole.USER },
    { id: 'user2', name: 'Jane Smith', email: 'jane@example.com', role: UserRole.USER },
  ] as User[],
  loading: false,
  error: null as string | null,
};

const usersSlice = createSlice({
  name: 'users',
  initialState: initialUsersState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      state.items.push(action.payload);
    },
    deleteUser: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(u => u.id !== action.payload);
    },
    updateUser: (state, action: PayloadAction<User>) => {
      const index = state.items.findIndex(u => u.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    }
  }
});

const initialAuthState: AuthState = {
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null,
  token: localStorage.getItem('token'),
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState: initialAuthState,
  reducers: {
    loginStart: (state) => { state.loading = true; },
    loginSuccess: (state, action: PayloadAction<{ user: any; token: string }>) => {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem('user', JSON.stringify(action.payload.user));
      localStorage.setItem('token', action.payload.token);
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    },
  },
});

const initialPostsState = {
  items: [] as Post[],
  categories: [] as Category[],
  loading: false,
  error: null as string | null,
  currentLanguage: (localStorage.getItem('lang') as Language) || 'si',
  isDarkMode: localStorage.getItem('theme') === 'dark',
};

const postsSlice = createSlice({
  name: 'posts',
  initialState: initialPostsState,
  reducers: {
    setPosts: (state, action: PayloadAction<Post[]>) => {
      state.items = action.payload;
    },
    setCategories: (state, action: PayloadAction<Category[]>) => {
      state.categories = action.payload;
    },
    addCategory: (state, action: PayloadAction<Category>) => {
      state.categories.push(action.payload);
    },
    deleteCategory: (state, action: PayloadAction<string>) => {
      state.categories = state.categories.filter(cat => cat.id !== action.payload);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.currentLanguage = action.payload;
      localStorage.setItem('lang', action.payload);
    },
    toggleDarkMode: (state) => {
      state.isDarkMode = !state.isDarkMode;
      localStorage.setItem('theme', state.isDarkMode ? 'dark' : 'light');
    },
    addPost: (state, action: PayloadAction<Post>) => {
      state.items.unshift(action.payload);
    },
    deletePost: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(post => post.id !== action.payload);
    },
    incrementViews: (state, action: PayloadAction<string>) => {
      const post = state.items.find(p => p.id === action.payload);
      if (post) post.views += 1;
    }
  },
});

export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;
export const { addUser, deleteUser, updateUser } = usersSlice.actions;
export const { 
  setPosts, 
  setCategories, 
  addCategory,
  deleteCategory,
  setLoading, 
  setLanguage, 
  toggleDarkMode, 
  addPost, 
  deletePost, 
  incrementViews 
} = postsSlice.actions;

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    posts: postsSlice.reducer,
    users: usersSlice.reducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
