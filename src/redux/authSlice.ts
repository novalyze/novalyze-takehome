import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from './store';
import { RegisteredUser } from './userSlice';

interface User {
  email: string;
  username: string;
  token: string;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

interface LoginPayload {
  email: string;
  password: string;
}

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null
};

export const loginUser = createAsyncThunk<
  User,
  LoginPayload,
  { state: RootState }
>(
  'auth/loginUser',
  async ({ email, password }, { getState, rejectWithValue }) => {
    await new Promise(res => setTimeout(res, 500));

    const users: RegisteredUser[] = getState().user.users;
    const foundUser = users.find(
      user => user.email === email && user.password === password
    );

    if (foundUser) {
      return {
        email: foundUser.email,
        username: foundUser.username,
        token: 'dummy-jwt-token'
      };
    } else {
      return rejectWithValue('Invalid email or password');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
