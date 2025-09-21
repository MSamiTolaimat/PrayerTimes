export default function LPrayer({ name, time }) {
  return (
    <div className="prayer">
      <p className="time_prayer">{time} </p>

      <p className="name_prayer">{name}</p>
    </div>
  );
}
