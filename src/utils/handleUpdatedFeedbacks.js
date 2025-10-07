export default function handleUpdatedFeedbacks(feedbacks, filter, sortBy) {
    // creating a copy of feedbacks array to avoid mutating the original state
    let list = feedbacks.slice();
    // filtering based on search query (filter)
    if (filter.trim()) {
        const q = filter.toLowerCase();
        // filtering the list
        // case insensitive search for name, email, message, date
        list = list.filter((i) => 
            
            i.name.toLowerCase().includes(q) ||
            i.email.toLowerCase().includes(q) || 
            i.message.toLowerCase().includes(q) || 
            i.date.toLowerCase().includes(q),
        );
    }
    // sorting based on sortBy value
    // used sort function to handle different options 
    if (sortBy === 'date_asc') list.sort((a, b) => new Date(a.date) - new Date(b.date));
    else if (sortBy === 'date_desc') list.sort((a, b) => new Date(b.date) - new Date(a.date));
    else if (sortBy === 'name_asc') list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'name_desc') list.sort((a, b) => b.name.localeCompare(a.name));

    // returning the updated list, this is copy of the original list to avoid mutation
    return list;
}