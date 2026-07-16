import "./App.css";
import Receipt from "./components/Receipt";
import data from "./data/receipt.json";

function App() {
  return (
    <div className="App">
      <Receipt {...data} />
    </div>
  );
}

export default App;
