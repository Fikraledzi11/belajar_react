function ActivityItem({ name, onDelete }) {
  return (
    <li>
      {name} <button onClick={onDelete}>Hapus</button>
    </li>
  );
}

export default ActivityItem;
