import { configureStore } from "@reduxjs/toolkit";
import FeedbackReducer from "./feedbackSlice.js";

const store = configureStore({
    reducer: {
        // for storing feedback items - handled by feedbackSlice
        feedback: FeedbackReducer,
    },
});

export default store;