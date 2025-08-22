import { useEffect, useState } from "react";
import ExpertCard from "./components/ExpertCard";
import Cart from "./components/Cart";

export default function App() {
  const [experts, setExperts] = useState([]);
  const [selected, setSelected] = useState([]);
  const budget = 10000000;

  useEffect(() => {
    fetch("/experts.json")
      .then((res) => res.json())
      .then((data) => setExperts(data))
      .catch((err) => console.error("Failed to load experts:", err));
  }, []);

  const handleAdd = (expert) => {
    if (!selected.find((e) => e.id === expert.id)) {
      setSelected([...selected, expert]);
    }
  };

  const handleRemove = (id) => {
    setSelected(selected.filter((e) => e.id !== id));
  };

  const totalSalary = selected.reduce((sum, e) => sum + e.salary, 0);

  return (
    <div className="bg-black min-h-screen text-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold mb-3 bg-gradient-to-r from-green-500 via-yellow-400 to-green-600 bg-clip-text text-transparent drop-shadow-lg">
            ⚔️ Make a Cyber Security Team ⚔️
          </h1>
          <p className="text-gray-400 mb-3 text-lg font-medium">
            Our server is under attack, assemble the best elite cyber squad!
          </p>
          <p className="bg-gradient-to-r from-gray-700 to-gray-600 text-yellow-400 inline-block px-6 py-2 rounded-lg shadow-md border border-green-500 font-bold">
            Total Budget: 10,000,000
          </p>
        </header>

        {/* Layout */}
        <main className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Experts grid */}
          <section className="lg:col-span-3 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {experts.map((expert) => (
              <ExpertCard
                key={expert.id}
                expert={expert}
                onAdd={() => handleAdd(expert)}
                isAdded={!!selected.find((e) => e.id === expert.id)}
              />
            ))}
          </section>

          {/* Cart */}
          <aside className="lg:col-span-1">
            <Cart
              selected={selected}
              totalSalary={totalSalary}
              budget={budget}
              onRemove={handleRemove}
            />
          </aside>
        </main>
      </div>
    </div>
  );
}
