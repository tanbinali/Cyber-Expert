export default function ExpertCard({ expert, onAdd, isAdded }) {
  return (
    <div
      className="bg-gradient-to-b from-gray-200 to-gray-400 rounded-xl border border-gray-500 
                 shadow-[0_4px_15px_rgba(255,215,0,0.4)] overflow-hidden 
                 flex flex-col transform transition duration-300 hover:scale-105"
    >
      <img
        src={expert.img}
        alt={expert.name}
        className="h-40 w-full object-cover"
      />
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-lg font-extrabold text-black drop-shadow-md">{expert.name}</h3>
        <p className="text-sm text-gray-800 italic">{expert.designation}</p>
        <p className="text-sm text-gray-700 mt-2">📍 {expert.address}</p>
        <p className="text-sm text-gray-700">🎂 Age: {expert.age}</p>
        <p className="mt-2 font-semibold text-green-800">
          💰 Salary: {expert.salary.toLocaleString()}
        </p>

        <button
          onClick={onAdd}
          disabled={isAdded}
          className={`mt-auto w-full px-3 py-2 rounded-lg text-sm font-semibold shadow-md transition
            ${
              isAdded
                ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 text-white"
            }
          `}
        >
          {isAdded ? "Added" : "Add to Team"}
        </button>
      </div>
    </div>
  );
}
