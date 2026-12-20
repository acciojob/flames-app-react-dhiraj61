import React, { Component, useState } from "react";
import '../styles/App.css';

class App extends Component {
    state = {
        name1: "",
        name2: "",
        status: "",
    }
    statusObj = { 1: "Friends", 2: "Love", 3: "Affection", 4: "Marriage", 5: "Enemy", 0: "Siblings" };

    handleClear = () => {
        this.setState({ name1: "",name2:"",status:"" });
    }

    handleCalculation = () => {
        let n1 = this.state.name1;
        let n2 = this.state.name2;
        n1 = n1.split("").sort().join("");
        n2 = n2.split("").sort().join("");
        let unmatched = 0;

        if(this.state.name1.length == 0 || this.state.name2.length == 0){
            return this.setState({status:"Please Enter valid input"});
        }      

        let i = 0,j=0;
        while((i < n1.length || j < n2.length) && (n1.length > 0 && n2.length > 0)){
            if(n1[i] === n2[j]){
                i++;
                j++;
            }else if(n1[i] < n2[j]){
                unmatched++;
                i++;
            }else{
                unmatched++;
                j++;
            }
        }

        this.setState({status:this.statusObj[unmatched%6]});

    }

    render() {
        return (
            <div id="main">
                <div>
                    <input type="text" data-testid="input1" name="name1" value={this.state.name1} onChange={(e) => this.setState({ name1: e.target.value })} />
                    <input type="text" data-testid="input2" name="name2" value={this.state.name2} onChange={(e) => this.setState({ name2: e.target.value })} />
                    <button data-testid="calculate_relationship" name="calculate_relationship" onClick={() => this.handleCalculation()}>Calculate RelationShip Future</button>
                    <button data-testid="clear" name="clear" onClick={() => this.handleClear()}>Clear</button>
                </div>
                <h3 data-testid="answer">{this.state.status}</h3>
            </div>
        )
    }
}


export default App;