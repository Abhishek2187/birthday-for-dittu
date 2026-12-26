import { createSlice } from '@reduxjs/toolkit';
import { CANDLE_COUNT } from '../data/content';

const freshCandles = () => Array(CANDLE_COUNT).fill(true);

const celebrationSlice = createSlice({
  name: 'celebration',
  initialState: {
    candlesLit: freshCandles(),
    wish: '',
    giftOpened: false,
  },
  reducers: {
    blowOutCandle(state, action) {
      state.candlesLit[action.payload] = false;
    },
    blowOutAll(state) {
      state.candlesLit = state.candlesLit.map(() => false);
    },
    saveWish(state, action) {
      state.wish = action.payload.trim().slice(0, 140);
    },
    relight(state) {
      state.candlesLit = freshCandles();
      state.wish = '';
    },
    setGiftOpened(state, action) {
      state.giftOpened = action.payload;
    },
  },
});

export const { blowOutCandle, blowOutAll, saveWish, relight, setGiftOpened } =
  celebrationSlice.actions;
export default celebrationSlice.reducer;
