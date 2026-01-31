import { Component } from "react"

export default class ClassComponent extends Component {
    state = { count: 0 }

    handleIncrement = () => {
        this.setState((prev) => ({ count: prev.count + 1 }))
    }

    handleReset = () => {
        this.setState({ count: 0 })
    }

    render() {
        return (
            <div className="card">
                <h2>Class component</h2>
                <p>Count: {this.state.count}</p>

                <div className="row">
                    <button type="button" onClick={this.handleIncrement}>
                        +1
                    </button>
                    <button type="button" onClick={this.handleReset}>
                        Reset
                    </button>
                </div>
            </div>
        )
    }
}