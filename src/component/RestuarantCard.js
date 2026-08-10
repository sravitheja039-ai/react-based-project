const RestuarantCard = ({ resData }) => {
  return (
    <div className="res-card">
      <img
        className="res-logo"
        src={resData.image}
        alt={resData.name}
      />

      <h3>{resData.name}</h3>

      <h4>{resData.cuisine}</h4>

      <h4>⭐ {resData.rating}</h4>

      <h4>{resData.prepTimeMinutes} mins</h4>

      <h4>{resData.difficulty}</h4>
    </div>
  );
};

export default RestuarantCard;