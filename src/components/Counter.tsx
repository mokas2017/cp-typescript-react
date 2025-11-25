import React, { Component } from "react";

// Décrit la structure de l'état interne du compteur.
interface CounterState {
    count: number;
}

// Composant de classe simple gérant l'incrément d'un compteur.
class Counter extends Component<{}, CounterState> {
    // Stocke la valeur affichée par le compteur.
    state: CounterState = { count: 0 };

    // Incrémente en se basant sur l'état précédent pour éviter les valeurs obsolètes.
    increment = () => {
        this.setState({ count: this.state.count + 1 });     
    };
    
    render() {
        return (
            <div>
                {/* Affiche la valeur actuelle du compteur. */}
                <p>Count: {this.state.count}</p>
                <button onClick={this.increment}>
                    Increment
                </button>
            </div>
        );
    }
}

export default Counter;