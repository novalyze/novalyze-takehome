import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { RootState } from './store';
import { RegisteredUser } from './userSlice';

interface ChangePasswordInput {
  email: string;
  currentPassword: string;
  newPassword: string;
}

interface PasswordState {
  loading: boolean;
  error: string | null;
  success: string | null;
}

const initialState: PasswordState = {
  loading: false,
  error: null,
  success: null,
};

export const changeUserPassword = createAsyncThunk<
  void,
  ChangePasswordInput,
  { state: RootState }
>('password/changeUserPassword', async (input, { getState, rejectWithValue }) => {
  const users = getState().user.users;
  const userIndex = users.findIndex(
    (u: RegisteredUser) => u.email === input.email && u.password === input.currentPassword
  );

  if (userIndex === -1) {
    return rejectWithValue('Current password is incorrect.');
  }

  getState().user.users[userIndex].password = input.newPassword;
});

const passwordSlice = createSlice({
  name: 'password',
  initialState,
  reducers: {
    clearPasswordStatus: (state) => {
      state.error = null;
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(changeUserPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(changeUserPassword.fulfilled, (state) => {
        state.loading = false;
        state.success = 'Password updated successfully.';
      })
      .addCase(changeUserPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearPasswordStatus } = passwordSlice.actions;
export default passwordSlice.reducer;
