import counterReducer from "@/store/Slice/counterSlice";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Slice/authSlice";
// Later we’ll import slices here
export const store = configureStore({
    reducer: {
        counter: counterReducer,
        auth: authReducer,
    },
});

// ✅ Types for TS support
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
