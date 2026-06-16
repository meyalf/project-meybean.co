export default function BeanCard({ bean }) {
  return (
    <div className="bean-card">
      <p className="bean-origin">{bean.origin.toUpperCase()}</p>
      <h3 className="bean-name">{bean.name}</h3>
      <span className="bean-roast">{bean.roast.toUpperCase()} ROAST</span>
      <p className="bean-notes">{bean.notes}</p>
      <p className="bean-price">{bean.price} <span className="bean-weight">/ {bean.weight}</span></p>
    </div>
  );
}
