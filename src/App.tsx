import React from "react";
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";
import './App.css';

const App: React.FC = () => {
    return (
        <div className="App">
        {/* Zone démonstration regroupant les composants locaux. */}
        <div style={{ border: "1px solid white", padding: "20px", margin: "20px" }}>
          <Greeting name="Med Karim" />
          <Counter />
        </div>
        
        </div>
    );
};

export default App;