import { configureStore, createSlice } from "@reduxjs/toolkit";

const songSlice = createSlice({
  name: "song",
  initialState: [] as string[],
  reducers: {
    addSong(state, action) {
      state.push(action.payload);
    },

    removeSong(_state, _action) {},
  },
});

const store = configureStore({
  reducer: songSlice.reducer,
});

export { store };
export const { addSong } = songSlice.actions;
