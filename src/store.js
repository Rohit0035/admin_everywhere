import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './store/index';

const store = configureStore({
  reducer: rootReducer,
  // optional: setup for middleware, devtools, etc.
});

export default store;