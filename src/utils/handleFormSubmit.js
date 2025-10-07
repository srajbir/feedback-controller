import { addFeedback } from "./feedbackSlice.js";

export default function handleFormSubmit(dispatch) {
    // Returns a function that handles form submission, this is done because dispatch is only available in component scope
    return async function handleAction(_prevState, formData) {
        
        const errors = {};

        // Getting Form items and trimming spaces
        const name = formData.get("name")?.trim();
        const email = formData.get("email")?.trim();
        const message = formData.get("message")?.trim();
        
        // Basic form validation
        if (!name) {
            errors.name = "Name is required.";
        }
        
        if (!email) {
            errors.email = "Email is required.";     
        }
        // Simple email regex
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.email = "Email is invalid.";
        }
        
        if (!message) {
            errors.message = "Message is required.";
        }
        
        // If there are errors, return them along with form data so that user input is not lost
        if (Object.keys(errors).length > 0) {
            return { errors , fieldData: { name, email, message }};
        }
        
        // If no errors, dispatch addFeedback action to add the new feedback item
        dispatch(addFeedback({
            id: Date.now().toString(), // using timestamp as a simple unique id, can be replaced with UUID if needed
            name,
            email,
            message,
            date: new Date().toLocaleString('en-GB'),// DD/MM/YYYY, HH:MM:SS format
        }));
        
        return { success: true};
    }
}
