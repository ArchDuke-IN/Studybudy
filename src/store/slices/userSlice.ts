import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../../types';

interface UserState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  user: null,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.loading = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    updateUserXP: (state, action: PayloadAction<number>) => {
      if (state.user) {
        state.user.xp += action.payload;
      }
    },
    updateUserPoints: (state, action: PayloadAction<number>) => {
      if (state.user) {
        state.user.points += action.payload;
      }
    },
    levelUp: (state) => {
      if (state.user) {
        state.user.level += 1;
      }
    },
    clearUser: (state) => {
      state.user = null;
      state.error = null;
    },
  },
});

export const {
  setUser,
  setLoading,
  setError,
  updateUserXP,
  updateUserPoints,
  levelUp,
  clearUser,
} = userSlice.actions;

export default userSlice.reducer;
