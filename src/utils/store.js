import { configureStore } from "@reduxjs/toolkit";
import FeedbackReducer from "./feedbackSlice.js";

const store = configureStore({
    reducer: {
        feedback: FeedbackReducer,
    },
});

export default store;