import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface SignupState {
  name: string;
  email: string;
  password: string;
  confirm: string;
  error: string;
  success: string;
  loading: boolean;
}

const initialState: SignupState = {
  name: "",
  email: "",
  password: "",
  confirm: "",
  error: "",
  success: "",
  loading: false,
};

const signupSlice = createSlice({
  name: "signup",
  initialState,
  reducers: {
    setName(state, action: PayloadAction<string>) {
      state.name = action.payload;
    },
    setEmail(state, action: PayloadAction<string>) {
      state.email = action.payload;
    },
    setPassword(state, action: PayloadAction<string>) {
      state.password = action.payload;
    },
    setConfirm(state, action: PayloadAction<string>) {
      state.confirm = action.payload;
    },
    setError(state, action: PayloadAction<string>) {
      state.error = action.payload;
    },
    setSuccess(state, action: PayloadAction<string>) {
      state.success = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    reset(state) {
      state.name = "";
      state.email = "";
      state.password = "";
      state.confirm = "";
      state.error = "";
      state.success = "";
      state.loading = false;
    },
  },
});

export const {
  setName,
  setEmail,
  setPassword,
  setConfirm,
  setError,
  setSuccess,
  setLoading,
  reset,
} = signupSlice.actions;

export default signupSlice.reducer;
