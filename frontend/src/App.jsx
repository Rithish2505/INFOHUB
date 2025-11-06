import Weather from "./components/Weather";
import Currency from "./components/Currency";
import Quote from "./components/Quote";
import Tabs from "./components/Tabs";
import "./App.css";

function App() {
  return (
    <div>
      <h1>InfoHub</h1>
      <Tabs
        tabs={{
          "🌤 Weather": <Weather />,
          "💱 Currency": <Currency />,
          "💬 Quote": <Quote />,
        }}
      />
    </div>
  );
}

export default App;
