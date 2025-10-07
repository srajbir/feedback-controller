import { createSlice } from "@reduxjs/toolkit";

const feedbackSlice = createSlice({
    name: "feedback",
    initialState: [],
    reducers: {
        addFeedback: (state, action) => {
            state.push(action.payload);
        },
        removeFeedback: (state, action) => {
            return state.filter((item) => item.id !== action.payload);
        }
    },
});

export default feedbackSlice.reducer;
export const { addFeedback, removeFeedback } = feedbackSlice.actions;