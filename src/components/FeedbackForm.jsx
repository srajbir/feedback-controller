import { useActionState } from "react";
import { useDispatch } from "react-redux";
import handleFormSubmit from "../utils/handleFormSubmit.js";

export default function FeedbackForm() {
    // Redux dispatch function to dispatch addFeedback action
    const dispatch = useDispatch();
    // form submission handler function - separated to utils for better readability
    // passing dispatch because it's only available in component scope
    const handleAction = handleFormSubmit(dispatch);
    // useActionState hook to manage form state (form current data), action (handler function) and pending state
    // arguments: error object and success flag 
    const [formState, formAction, isPending] = useActionState(handleAction, {errors: {}, success: false});

    return (
        <section className="rounded-lg bg-gray-50 px-2 py-4 shadow-lg m-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-6">
                Feedback Form
            </h2>

            <div className="mx-auto w-full max-w-7xl">
                <form className="flex flex-col gap-3" action={formAction}>
                    <label htmlFor="name" className="font-semibold">Name:</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        // used default value to retain user input on validation errors
                        defaultValue={formState?.fieldData?.name || ''}
                        placeholder="Enter your name here"
                        className={`form-input ${formState?.errors?.name ? 'outline outline-red-600' : 'outline-none'}`}
                    />
                    {/* Displaying error message if name field has error */}
                    {formState?.errors?.name && <p className="text-sm text-red-600">{formState?.errors.name}</p>}

                    <label htmlFor="email" className="font-semibold">Email:</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        // used default value to retain user input on validation errors
                        defaultValue={formState?.fieldData?.email || ''}
                        placeholder="Enter your email here"
                        className={`form-input ${formState?.errors?.email ? 'outline outline-red-600' : 'outline-none'}`}
                    />
                    {/* Displaying error message if email field has error */}
                    {formState?.errors?.email && <p className="text-sm text-red-600">{formState?.errors?.email}</p>}

                    <label htmlFor="message" className="font-semibold">Message:</label>
                    <textarea
                        id="message"
                        name="message"
                        // used default value to retain user input on validation errors
                        defaultValue={formState?.fieldData?.message || ''}
                        placeholder="Enter your message here"
                        className={`form-input ${formState?.errors?.message ? 'outline outline-red-600' : 'outline-none'}`}
                        rows={5}
                    />
                    {/* Displaying error message if message field has error */}
                    {formState?.errors?.message && <p className="text-sm text-red-600">{formState?.errors?.message}</p>}

                    <button type="submit" disabled={isPending} className="px-4 py-2 bg-[#273b7a] text-white rounded transition-all duration-200 font-bold cursor-pointer shadow-sm hover:bg-[#5a78f0] active:scale-95 disabled:bg-[#cccccc] disabled:text-[#666666] disabled:cursor-not-allowed disabled:opacity-70">
                        {isPending ? "Submitting..." : "Submit"}
                    </button>
                    {/* Displaying success message if form submission was successful */}
                    {formState?.success && <p className="text-sm text-green-600">Thank you for your feedback!</p>}
                </form>
            </div>
        </section>
    );
}