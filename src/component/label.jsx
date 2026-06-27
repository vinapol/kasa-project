import "../style/label-badge.scss"

export default function Label({ index, content }) {
  return (
    <div className="label-badge" data-index={index}>
      <p>{content}</p>
    </div>
  );
}
