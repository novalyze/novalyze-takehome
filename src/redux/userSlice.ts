import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface RegisteredUser {
  username: string;
  password: string;
  email: string;
}

interface UserState {
  users: RegisteredUser[];
}

import { dummyUsers } from '../data/users';

const initialState: UserState = {
  users: [...dummyUsers] 
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    registerUser: (state, action: PayloadAction<RegisteredUser>) => {
      state.users.push(action.payload);
    }
  }
});

export const { registerUser } = userSlice.actions;
export default userSlice.reducer;
