interface Props {
  items: string[];
  onDelete: (item: string) => void;
}

function ListGroup({ items, onDelete }: Props) {
  return (
    <>
      {items.length === 0 && <p>No items to display</p>}

      <ul className="list-group">
        {items.map((item) => (
          <li key={item} className="list-group-item">
            {item}
            <button
              className="btn btn-danger btn-sm ms-2"
              onClick={() => onDelete(item)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
export default ListGroup;
