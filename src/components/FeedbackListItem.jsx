import { removeFeedback } from "../utils/feedbackSlice";
import { useDispatch } from "react-redux";
import binIcon from '../assets/bin.svg';
import ModelComponent from "./ModelComponent";
import { useState } from "react";

export default function FeedbackListItem({ feedback }) {
    // state to manage visibility of the delete confirmation model of feedback item
    const [isModelOpen, setIsModelOpen] = useState(false);
    // Redux dispatch function to dispatch removeFeedback action
    const dispatch = useDispatch();
    // Handler function to delete the feedback item
    const handleDelete = () => {
        dispatch(removeFeedback(feedback.id));
        // Close the model after deletion
        setIsModelOpen(false);
    };
    
    return (
        <>
            <div className="bg-white p-4 rounded-md shadow-md hover:shadow-lg transition-all duration-300 mb-4">
                {/* Delete button to open the confirmation model */}
                <button type="button" onClick={() => (setIsModelOpen(true))} className="relative top-2 right-0 float-right">
                    <img src={binIcon} alt="Remove" className="w-5 h-5 cursor-pointer" />
                </button>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <div className="flex flex-wrap gap-2 sm:gap-6 items-baseline">
                        <span className="text-md font-semibold text-black bg-gray-200 rounded-md py-1 px-3">{feedback.name}</span>
                        <span className="text-sm text-gray-700 bg-gray-100 rounded-md py-1 px-3">{feedback.email}</span>
                        <span className="text-sm text-gray-700 bg-gray-100 rounded-md py-1 px-3"> {feedback.date}</span>
                    </div>
                </div> 
                <p className="mt-2 text-gray-800">{feedback.message}</p>
            </div>
            
            {/* Custom Modal Component for delete confirmation */}
            <ModelComponent 
                isOpen={isModelOpen}
                message="Are you sure you want to delete this feedback?"
                onConfirm={handleDelete}
                onCancel={() => setIsModelOpen(false)}
            />
        </>
    );
}
