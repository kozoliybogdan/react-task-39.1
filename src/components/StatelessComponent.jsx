export default function StatelessComponent({ title, text }) {
    return (
        <div className="card">
            <h2>Stateless component</h2>
            <h3>{title}</h3>
            <p>{text}</p>
        </div>
    )
}