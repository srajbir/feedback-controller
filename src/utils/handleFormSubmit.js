import { addFeedback } from "./feedbackSlice.js";

export default function handleFormSubmit(dispatch) {
    return async function handleAction(prevState, formData) {
        
        const errors = {};
        const name = formData.get("name")?.trim();
        const email = formData.get("email")?.trim();
        const message = formData.get("message")?.trim();
        
        if (!name) {
            errors.name = "Name is required.";
        }
        
        if (!email) {
            errors.email = "Email is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.email = "Email is invalid.";
        }
        
        if (!message) {
            errors.message = "Message is required.";
        }
        
        if (Object.keys(errors).length > 0) {
            return { errors , fieldData: { name, email, message }};
        }
        
        dispatch(addFeedback({
            id: Date.now().toString(),
            name,
            email,
            message,
            date: new Date().toLocaleString('en-GB'),
        }));
        
        return { success: true};
    }
}
