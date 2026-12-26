import { createSlice } from '@reduxjs/toolkit';

const gallerySlice = createSlice({
  name: 'gallery',
  initialState: { activeIndex: null },
  reducers: {
    openPhoto(state, action) {
      state.activeIndex = action.payload;
    },
    closePhoto(state) {
      state.activeIndex = null;
    },
  },
});

export const { openPhoto, closePhoto } = gallerySlice.actions;
export default gallerySlice.reducer;
