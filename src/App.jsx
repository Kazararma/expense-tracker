import { useState } from 'react'

function App() {
  const [expenses, setExpenses] = useState([
    { id: 1, text: "Hackathon Snacks", amount: -150 },
    { id: 2, text: "Freelance Gig", amount: 3000 },
  ]);

  const [inputText, setInputText] = useState("");
  const [inputAmount, setInputAmount] = useState("");

  const balance = expenses.reduce((acc, item) => acc + item.amount, 0);

  function addTransaction() {
    if(!inputText || !inputAmount) return;
    const newTransaction = {
      id: Date.now(),
      text: inputText,
      amount: parseInt(inputAmount)
    };
    setExpenses([newTransaction, ...expenses]);
    setInputText("");
    setInputAmount("");
  }

  function deleteTransaction(id) {
    setExpenses(expenses.filter(item => item.id !== id));
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center items-center font-sans">
      <div className="w-full max-w-md p-6 bg-gray-800 rounded-xl shadow-2xl border border-gray-700">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-400">🚀 Expense Tracker</h1>
        
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-lg mb-6 text-center shadow-lg">
          <p className="text-gray-100 uppercase text-sm tracking-wider">Current Balance</p>
          <h2 className="text-5xl font-bold mt-2">₹{balance}</h2>
        </div>

        <div className="flex gap-2 mb-6">
          <input 
            type="text" 
            placeholder="Expense" 
            className="p-3 rounded-lg bg-gray-700 border border-gray-600 w-full focus:outline-none focus:border-blue-500 transition"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <input 
            type="number" 
            placeholder="₹" 
            className="p-3 rounded-lg bg-gray-700 border border-gray-600 w-24 focus:outline-none focus:border-blue-500 transition"
            value={inputAmount}
            onChange={(e) => setInputAmount(e.target.value)}
          />
          <button 
            className="bg-green-500 px-5 py-3 rounded-lg font-bold hover:bg-green-600 transition shadow-lg"
            onClick={addTransaction}
          >
            +
          </button>
        </div>

        <ul className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
          {expenses.map((t) => (
            <li key={t.id} className="flex justify-between items-center bg-gray-700 p-3 rounded-lg border-l-4 hover:bg-gray-600 transition"
                style={{ borderColor: t.amount < 0 ? '#ef4444' : '#22c55e' }}>
              <div className="flex flex-col">
                <span className="font-medium">{t.text}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className={`font-bold ${t.amount < 0 ? "text-red-400" : "text-green-400"}`}>
                  {t.amount}
                </span>
                <button onClick={() => deleteTransaction(t.id)} className="text-gray-500 hover:text-red-500">✕</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App