import { useState } from "react";
import "./App.css";
import NewProduct from "./components/NewProduct";
import Overview from "./components/Overview";

function App() {
  const [refresh, setRefresh] = useState(false);
  const triggerRefresh = () => setRefresh(!refresh);

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold mb-8 text-blue-600">Online Shop</h1>
      <div className="flex flex-col md:flex-row gap-8 w-full max-w-5xl">
        <div className="bg-white p-6 rounded-2xl shadow w-full md:w-1/2 h-1/2">
          <NewProduct onAdded={triggerRefresh} />
        </div>
        <div className="bg-white p-6 rounded-2xl shadow w-full md:w-full">
          <Overview refresh={refresh} />
        </div>
      </div>
    </main>
  );
}

export default App;
