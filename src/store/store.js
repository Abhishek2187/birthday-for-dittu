import { configureStore } from '@reduxjs/toolkit';
import celebrationReducer from './celebrationSlice';
import galleryReducer from './gallerySlice';

export const store = configureStore({
  reducer: {
    celebration: celebrationReducer,
    gallery: galleryReducer,
  },
});
