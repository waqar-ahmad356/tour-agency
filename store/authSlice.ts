import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface User {
  id: string;
  name: string;
  email: string;
  isAdmin?: boolean;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Load initial state from localStorage if available
const loadInitialState = (): AuthState => {
  if (typeof window !== 'undefined') {
    try {
      const savedAuth = localStorage.getItem('auth');
      if (savedAuth) {
        return JSON.parse(savedAuth);
      }
    } catch (error) {
      console.error('Error loading auth from localStorage:', error);
    }
  }
  return {
    user: null,
    isAuthenticated: false,
    isLoading: false,
  };
};

const initialState: AuthState = loadInitialState();

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
    },
    loginSuccess: (state, action: PayloadAction<{ user: User; accessToken: string }>) => {
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.isLoading = false;
      // Save to localStorage (without token for security)
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth', JSON.stringify({
          user: action.payload.user,
          isAuthenticated: true,
          isLoading: false
        }));
        // Set access token in axios
        import('@/lib/axios').then(({ setAccessToken }) => {
          setAccessToken(action.payload.accessToken);
        });
      }
    },
    refreshSuccess: (state, action: PayloadAction<{ user: User; accessToken: string }>) => {
      state.user = action.payload.user;
      state.isAuthenticated = true;
      // Update localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth', JSON.stringify({
          user: action.payload.user,
          isAuthenticated: true,
          isLoading: false
        }));
        // Set access token in axios
        import('@/lib/axios').then(({ setAccessToken }) => {
          setAccessToken(action.payload.accessToken);
        });
      }
    },
    loginFailure: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isLoading = false;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      // Clear localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth');
      }
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, refreshSuccess } = authSlice.actions;
export default authSlice.reducer;
