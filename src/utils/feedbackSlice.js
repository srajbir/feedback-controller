import { createSlice } from "@reduxjs/toolkit";

const feedbackSlice = createSlice({
    name: "feedback",
    initialState: [],
    reducers: {
        // adding feedback list item - payload is the new feedback item
        addFeedback: (state, action) => {
            state.push(action.payload);
        },

        // removing feedback list item - payload is the id of the feedback item to be removed
        removeFeedback: (state, action) => {
            return state.filter((item) => item.id !== action.payload);
        }
    },
});

export default feedbackSlice.reducer;
export const { addFeedback, removeFeedback } = feedbackSlice.actions;