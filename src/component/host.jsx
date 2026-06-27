import "../style/host.scss";

export default function Host({ id, firstName, name, image }) {
  return (
    <div className="hostCard" data-index={id}>
      <div className="hostName">
        <span>{name}</span>
        <span>{firstName}</span>
      </div>
      <img src={image}></img>
    </div>
  );
}
