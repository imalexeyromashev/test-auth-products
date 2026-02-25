import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { LoginRequest, LoginResponse, AuthState } from '../types/auth';

const getStoredAuth = (): LoginResponse | null => {
  const stored = localStorage.getItem('auth') || sessionStorage.getItem('auth');
  return stored ? JSON.parse(stored) : null;
};

const initialState: AuthState = {
  user: getStoredAuth(),
  isLoading: false,
  error: null,
  isAuthenticated: !!getStoredAuth(),
};

export const login = createAsyncThunk(
  'auth/login',
  async ({ username, password, rememberMe }: LoginRequest & { rememberMe: boolean }, { rejectWithValue }) => {
    try {
      const response = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          password,
          expiresInMins: 30,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        return rejectWithValue(error.message || 'Ошибка авторизации');
      }

      const data: LoginResponse = await response.json();
      return { data, rememberMe };
    } catch {
      return rejectWithValue('Ошибка соединения с сервером');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('auth');
      sessionStorage.removeItem('auth');
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<{ data: LoginResponse; rememberMe: boolean }>) => {
        state.isLoading = false;
        state.user = action.payload.data;
        state.isAuthenticated = true;
        
        const storage = action.payload.rememberMe ? localStorage : sessionStorage;
        storage.setItem('auth', JSON.stringify(action.payload.data));
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;