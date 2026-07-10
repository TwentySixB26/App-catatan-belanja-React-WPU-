import { useState } from "react";
import Header from "./components/Header";
import Form from "./components/Form";
import GroceryList from "./components/GroceryList";
import Footer from "./components/Footer";

const groceryItems = [
  {
    id: 1,
    name: 'Kopi biawak',
    quantity: 2,
    checked: true,
  },
  {
    id: 2,
    name: 'Gula ABC',
    quantity: 5,
    checked: false,
  },
  {
    id: 3,
    name: 'Air hitam',
    quantity: 3,
    checked: true,
  },
];




function App() {
  const [items, setItems] = useState(groceryItems);     //menyimpan semua data yang ada, untuk awal nya boleh kosong tanpa di isi groceryItems

  function handleAddItem(item) {
    setItems([...items, item]) ;    // menambahkan item baru ke dalam array items, hal tersebut dilakukan untuk menduplicate array items yang lama dan menambahkan item baru ke dalam array items yang baru. Hal ini dilakukan untuk menjaga prinsip immutability pada React, sehingga state tidak diubah secara langsung, melainkan dibuat salinan baru dengan perubahan yang diinginkan.
  }

  function handleDeleteItem(id) {

    // filter Fungsinya: membuat array baru berisi elemen yang lolos kondisi.
    // sistem akan memasukan state items yang lama ke dalam function filter, lalu akan memeriksa setiap item di dalam array items, jika item.id tidak sama dengan id yang dikirimkan maka item tersebut akan dimasukan ke dalam array baru. Jika item.id sama dengan id yang dikirimkan maka item tersebut tidak akan dimasukan ke dalam array baru. Sehingga hasil akhirnya adalah array baru yang berisi semua item kecuali item yang memiliki id yang sama dengan id yang dikirimkan.
    setItems((items)=> items.filter((item) => item.id !== id)) ;  
  }


  function handleToggleItem(id) {
    //items akan diubah menjadi array baru dengan menggunakan map, jika item.id sama dengan id yang dikirimkan maka item tersebut akan diubah menjadi object baru dengan properti checked yang diubah menjadi kebalikan dari nilai sebelumnya, jika item.id tidak sama dengan id yang dikirimkan maka item tersebut akan tetap sama. Sehingga hasil akhirnya adalah array baru yang berisi semua item dengan properti checked yang diubah sesuai dengan id yang dikirimkan.
    setItems((items) => items.map((item) => item.id === id ? { ...item, checked: !item.checked } : item)) ; 
  }

  // untuk menghapus semua items
  function handleClearItems() {
    setItems([])
  }


  return (
    <div className="app">
      <Header/>

      {/* onAddItem={handleAddItem} digunakan untuk mengirim function handleAddItem */}
      <Form onAddItem={handleAddItem} /> 
      
      {/*props items diperoleh dari (const items)  */}
      {/* onDeleteItem={handleDeleteItem} digunakan untuk mengirim function handleDeleteItem */}
      {/* onToggleItem={handleToggleItem} digunakan untuk mengirim function handleToggleItem */}
      {/* onClearItems={handleClearItems} digunakan untuk mengirim function handleClearItems */}
      <GroceryList items={items} onDeleteItem={handleDeleteItem} onToggleItem={handleToggleItem} onClearItems={handleClearItems}/>     
      
       {/*props items diperoleh dari (const items)  */}
      <Footer items={items}/>
    </div>
  );
}

export default App;