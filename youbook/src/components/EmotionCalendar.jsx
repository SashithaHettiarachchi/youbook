import "../styles/emotionCalendar.css";

const moods = [
  "😊", "😔", "😰", "😄", "😊", "😄", "😔",
  "😄", "😊", "😰", "😔", "😊", "😄", "😊",
  "😰", "😊", "😔", "😄", "😊", "😰", "😔",
  "😊", "😄", "😊", "😰", "😊", "😔", "😄",
  "😊", "😄"
];

function EmotionCalendar() {
  return (
    <div className="calendar-container">
      <h3>📅 Your Emotion Calendar</h3>

      <div className="calendar-grid">
        {moods.map((mood, index) => (
          <div key={index} className="calendar-day">
            <span className="day-number">{index + 1}</span>
            <span className="mood-emoji">{mood}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EmotionCalendar;
