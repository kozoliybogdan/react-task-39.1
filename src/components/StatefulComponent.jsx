import { useState } from "react"

export default function StatefulComponent() {
    const [count, setCount] = useState(0)

    const handleIncrement = () => {
        setCount((prev) => prev + 1)
    }

    const handleReset = () => {
        setCount(0)
    }

    return (
        <div className="card">
            <h2>Stateful component</h2>
            <p>Count: {count}</p>

            <div className="row">
                <button type="button" onClick={handleIncrement}>
                    +1
                </button>
                <button type="button" onClick={handleReset}>
                    Reset
                </button>
            </div>
        </div>
    )
}