export default function handleUpdatedFeedbacks(feedbacks, filter, sortBy) {
    let list = feedbacks.slice();
    if (filter.trim()) {
        const q = filter.toLowerCase();
        list = list.filter((i) => 
            i.name.toLowerCase().includes(q) || 
            i.email.toLowerCase().includes(q) || 
            i.message.toLowerCase().includes(q) || 
            i.date.toLowerCase().includes(q),
        );
    }

    if (sortBy === 'date_asc') list.sort((a, b) => new Date(a.date) - new Date(b.date));
    else if (sortBy === 'date_desc') list.sort((a, b) => new Date(b.date) - new Date(a.date));
    else if (sortBy === 'name_asc') list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'name_desc') list.sort((a, b) => b.name.localeCompare(a.name));
    
    return list;
}