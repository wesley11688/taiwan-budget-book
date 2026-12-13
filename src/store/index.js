import billReducer from '@/store/module/billstore';
import { configureStore } from '@reduxjs/toolkit';
const store = configureStore({
  reducer: {
    billstore: billReducer,
  },
});

export default store;
