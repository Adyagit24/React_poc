import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "../component/features/theme/themeSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
});
