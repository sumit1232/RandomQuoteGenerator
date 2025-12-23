import { useState } from "react";

const quotes = [
  { content: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { content: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { content: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { content: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
];

function App() {
  const [quote, setQuote] = useState(quotes[0].content);
  const [author, setAuthor] = useState(quotes[0].author);

  const generateQuote = () => {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(random.content);
    setAuthor(random.author);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-indigo-700 mb-6 text-center">Random Quote Generator</h1>

      <div className="bg-white p-6 rounded-lg shadow max-w-xl text-center">
        <p className="text-xl mb-4">"{quote}"</p>
        <p className="text-gray-500 mb-4">- {author}</p>
        <button
          onClick={generateQuote}
          className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-500 transition"
        >
          Generate Quote
        </button>
      </div>
    </div>
  );
}

export default App;
