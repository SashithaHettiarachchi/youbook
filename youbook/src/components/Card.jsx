function Card({ title, icon, description, onClick, mood = "neutral" }) {
  return (
    <div className={`card mood-${mood}`} onClick={onClick}>
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default Card;
