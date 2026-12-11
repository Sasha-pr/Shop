// Five stars, partially filled according to the rating (4.5 -> 90%).
export default function Stars({ value }) {
  const fill = `${Math.max(0, Math.min(5, value)) * 20}%`;
  return (
    <span
      className="stars"
      style={{ '--fill': fill }}
      role="img"
      aria-label={`${value} out of 5 stars`}
    >
      ★★★★★
    </span>
  );
}
