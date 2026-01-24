import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Quest } from '../../types';

interface QuestState {
  quests: Quest[];
  activeQuests: Quest[];
  completedQuests: Quest[];
  loading: boolean;
  error: string | null;
}

const initialState: QuestState = {
  quests: [],
  activeQuests: [],
  completedQuests: [],
  loading: false,
  error: null,
};

const questSlice = createSlice({
  name: 'quest',
  initialState,
  reducers: {
    setQuests: (state, action: PayloadAction<Quest[]>) => {
      state.quests = action.payload;
      state.activeQuests = action.payload.filter(q => q.status === 'active');
      state.completedQuests = action.payload.filter(q => q.status === 'completed');
      state.loading = false;
    },
    updateQuestProgress: (state, action: PayloadAction<{ questId: string; progress: number }>) => {
      const quest = state.quests.find(q => q.id === action.payload.questId);
      if (quest) {
        quest.progress = action.payload.progress;
        if (quest.progress >= quest.target) {
          quest.status = 'completed';
        }
      }
    },
    completeQuest: (state, action: PayloadAction<string>) => {
      const quest = state.quests.find(q => q.id === action.payload);
      if (quest) {
        quest.status = 'completed';
        quest.progress = quest.target;
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  setQuests,
  updateQuestProgress,
  completeQuest,
  setLoading,
  setError,
} = questSlice.actions;

export default questSlice.reducer;
