function Footer({items}) {

  //jika items kosong 
  if(items.length === 0) {
    return (
      <footer className="stats">
        Belanja mu masih kosong, ayo belanja dulu 😎
      </footer>
    )
  }

  const totalItems = items.length ;   // menghitung total barang yang ada di daftar belanjaan
  const checkedItems = items.filter((item) => item.checked === true).length ;   // menghitung total barang yang sudah dibeli di daftar belanjaan
  const percentage = Math.round((checkedItems / totalItems) * 100) ;   // menghitung persentase barang yang sudah dibeli di daftar belanjaan

  return(
      <footer className="stats">
        Ada {totalItems} barang di daftar belanjaan, {checkedItems} barang sudah dibeli ({percentage}%)
      </footer>
  )
}


export default Footer ;