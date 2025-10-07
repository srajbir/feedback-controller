import { useSelector } from "react-redux";
import { useState, useMemo } from "react";
import FeedbackListItem from "./FeedbackListItem";
import handleUpdatedFeedbacks from "../utils/handleUpdatedFeedbacks.js";

export default function FeedbackList() {
    const [filter, setFilter] = useState("");
    const [sortBy, setSortBy] = useState("date_desc");
    const feedbacks = useSelector(state => state.feedback);

    const updatedFeedbacks = useMemo(() => {
        return handleUpdatedFeedbacks(feedbacks, filter, sortBy);
    }, [filter, feedbacks, sortBy]);

    return (
        <section className="rounded-lg bg-gray-50 px-2 py-4 shadow-lg m-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-6">
                Feedback List
            </h2>

            <div className="flex sm:flex-row flex-col mb-6 mx-auto p-0.5 bg-gray-100 rounded gap-0.5 border border-gray-100 shadow-md">
                <form className="p-1 border flex flex-row flex-grow border-gray-200 bg-white rounded">
                    <input
                        id="filter"
                        name="filter"
                        type="text"
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                        placeholder="Search feedback..."
                        className="px-4 py-2 flex-grow bg-white outline-none"
                    />
                    <button type="button" onClick={() => setFilter('')} disabled={!filter} className={`py-2 px-4 bg-gray-100 rounded shadow-sm hover:bg-gray-200 ${filter ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>X</button>
                </form>

                <select name="sortby" id="sortby" value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2 border text-gray-500 border-gray-200 bg-white rounded outline-none" >
                    <option value="date_desc">Sort by Date (Newest)</option>
                    <option value="date_asc">Sort by Date (Oldest)</option>
                    <option value="name_asc">Sort by Name (A-Z)</option>
                    <option value="name_desc">Sort by Name (Z-A)</option>
                </select>
            </div>

            <div className="mx-auto w-full">
                {updatedFeedbacks.length === 0 ? (
                    <p className="text-center text-gray-600">No feedback available.</p>
                ) : (
                    updatedFeedbacks.map(feedback => (
                        <FeedbackListItem key={feedback.id} feedback={feedback} />
                    ))
                )}
            </div>
        </section>
    );
}