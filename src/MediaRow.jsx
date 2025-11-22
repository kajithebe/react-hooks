const MediaRow = ({item, setSelectedItem}) => {
  return (
    <tr onClick={() => setSelectedItem(item)}>
      <td>{item.title}</td>
      <td>{item.username}</td>
    </tr>
  );
};

export default MediaRow;
