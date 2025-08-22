import { TrashIcon } from "@heroicons/react/24/solid";

export default function Cart({ selected, totalSalary, budget, onRemove }) {
  const overBudget = totalSalary > budget;

  return (
    <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl shadow-xl border border-yellow-500 p-5 sticky top-4">
      <h2 className="text-xl font-bold mb-4 text-yellow-400 drop-shadow-md">
        🛡️ Team Summary
      </h2>

      <p className="mb-2 text-gray-300">
        Total Experts: <span className="font-semibold text-white">{selected.length}</span>
      </p>
      <p className="mb-4 text-gray-300">
        Total Salary:{" "}
        <span className="font-semibold text-green-400">
          {totalSalary.toLocaleString()}
        </span>
      </p>

      {overBudget ? (
        <p className="text-red-500 font-semibold mb-4 drop-shadow-md">
          Over budget by {(totalSalary - budget).toLocaleString()}!
        </p>
      ) : (
        <p className="text-green-400 mb-4">
          Remaining: {(budget - totalSalary).toLocaleString()}
        </p>
      )}

      <div className="space-y-2 mb-4">
        {selected.map((e) => (
          <div
            key={e.id}
            className="flex items-center justify-between bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 shadow-md"
          >
            <div className="flex items-center gap-2">
              <img
                src={e.img}
                alt={e.name}
                className="w-9 h-9 rounded-full object-cover border border-yellow-400 shadow-[0_0_10px_rgba(255,215,0,0.6)]"
              />
              <div className="flex flex-col">
                <span className="text-gray-200 font-semibold">{e.name}</span>
                <span className="text-xs text-gray-400">Age: {e.age}</span>
              </div>
            </div>
            <button
              onClick={() => onRemove(e.id)}
              className="text-red-400 hover:text-red-500 transition"
              title="Remove"
            >
              <TrashIcon className="w-5 h-5" />
            </button>
          </div>
        ))}
        {selected.length === 0 && (
          <p className="text-gray-500">No experts added yet.</p>
        )}
      </div>
    </div>
  );
}
