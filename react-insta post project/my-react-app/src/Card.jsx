

function Card(props) {
  return(
    <div className="cards">
    <div className="card">
      <img src={props.image} />
    <p>{props.name}</p>
      <button>{props.like}</button>
    </div>
    </div>
    );
}
export default Card;