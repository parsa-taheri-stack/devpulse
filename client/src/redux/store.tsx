import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "./user.slice.tsx";

export const Store = configureStore({
  reducer: {
    users: usersReducer,
  },
});

// Get the type of our store variable
export type AppStore = typeof store;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = AppStore["dispatch"];
