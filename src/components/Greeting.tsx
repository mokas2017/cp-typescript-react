import React from "react";

// Type des propriétés attendues pour personnaliser le message.
interface GreetingProps {
  name: string;
}

// Rend un titre de salutation avec le nom fourni.
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <h1>Hello, {name}!</h1>;
};

export default Greeting;