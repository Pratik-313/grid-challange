function GridElement({value, index, onElementClick}) {
    const handleClick = () => {
        onElementClick(index)
    }
  return (
    <div className="GridElement">
      <button onClick={handleClick}>
      {value}</button>
    </div>
  );
}

export default GridElement;