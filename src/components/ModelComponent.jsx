export default function ModelComponent({ isOpen, message, onConfirm, onCancel }) {
    // If not open, return null to not render anything
    if (!isOpen) return null;
    return (
        <div className="bg-black/50 fixed inset-0 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-md shadow-lg w-11/12 sm:w-lg flex flex-col items-center">
                <h2 className="text-xl font-semibold mb-4">{message}</h2>
                <div className="flex space-x-4">
                    <button onClick={onConfirm} className="px-6 py-2 bg-[#273b7a] text-white rounded transition-all duration-200 font-bold cursor-pointer shadow-sm hover:bg-[#5a78f0] active:scale-95">
                        Yes
                    </button>
                    <button onClick={onCancel} className="px-6 py-2 bg-[#7a3127] text-white rounded transition-all duration-200 font-bold cursor-pointer shadow-sm hover:bg-[#f05a5a] active:scale-95">
                        No
                    </button>
                </div>
            </div>
        </div>
    );
}