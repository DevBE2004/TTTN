import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // Mặc định dùng localStorage
import authReducer from './authSlice';

// Cấu hình persist
const persistConfig = {
  key: 'root', 
  storage,    
  // whitelist: ['auth'],
};

// Tạo persisted reducer
const persistedReducer = persistReducer(persistConfig, authReducer);

// Tạo store với persisted reducer
const store = configureStore({
  reducer: {
    auth: persistedReducer, 
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

// Tạo persistor
export const persistor = persistStore(store);
export default store;