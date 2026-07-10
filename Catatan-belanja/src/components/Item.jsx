function Item({ item, onDeleteItem, onToggleItem }) {
  return (
    <li key={item.id}>
      
      {/* onclick menggunakan anonymous function, agar function tidak langsung dipanggil */}
      <input type="checkbox" onChange={()=>onToggleItem(item.id)} checked={item.checked}/>

      {/* item.checked ? { textDecoration: "line-through" } : {} 
        digunakan untuk memberikan style coret ketika barang sudah dibeli */}
      <span style={item.checked ? { textDecoration: "line-through" } : {}}> {item.quantity} {item.name}</span>  

      {/* onclick menggunakan anonymous function, agar function tidak langsung dipanggil */}
      <button className="delete-btn" onClick={ () => onDeleteItem(item.id)}>&times;</button>       
    </li>
  )
}


export default Item ;