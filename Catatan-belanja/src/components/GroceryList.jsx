import { useState } from "react";
import Item from "./Item";

function GroceryList({items, onDeleteItem, onToggleItem, onClearItems}) {

  const [sortBy, setsortBy ] = useState("input") ;   // menyimpan state untuk mengurutkan data, default nya adalah berdasarkan yg di inputkan user

  let sortedItems ; // menyimpan data yang sudah diurutkan

  // urutkan berdasarkan urutan input
  if(sortBy === "input") {
    sortedItems = items ;   
  }

  // urut berdasarkan nama
  if(sortBy === "name") {
    
    // 1. items.slice() → membuat salinan baru dari array items.
    // Kenapa tidak langsung items.sort(...)? Karena .sort() akan mengubah array asli.
    // Dengan slice(), kita menjaga immutability: data asli tetap utuh, kita hanya urutkan salinan.
    
    // 2. a.name.localeCompare(b.name) adalah cara membandingkan string di JavaScript.
    // Hasilnya:
    // -1 →  a.name harus muncul sebelum b.name dalam urutan.
    // 0 →  keduanya sama (tidak ada perubahan urutan).
    // 1 →  a.name harus muncul sesudah b.name dalam urutan.
    //Analogi sehari-hari : 
    // Bayangkan Anda sedang menyusun daftar nama teman secara alfabetis:
    // Kalau Anda bandingkan "Andi" dengan "Budi":
    // "Andi" lebih dulu → hasil -1.
    // Kalau Anda bandingkan "Budi" dengan "Budi":
    // Sama → hasil 0.
    // Kalau Anda bandingkan "Cici" dengan "Budi":
    // "Cici" sesudah "Budi" → hasil 1.
    
    sortedItems = items.slice().sort((a, b) => a.name.localeCompare(b.name)) ;   // jika sortBy adalah name maka data akan diurutkan berdasarkan nama barang
  }


  // urut berdasarkan ceklis, konsep nya sama dengan name
  if(sortBy === "checked") {
    // a.checked - b.checked akan menghasilkan:
    // -1 → a.checked false, b.checked true (a harus muncul sebelum b)
    // 0 → keduanya sama (tidak ada perubahan urutan)
    // 1 → a.checked true, b.checked false (a harus muncul sesudah b)

    //jika ingin true yang pertama maka bisa menggunakan b.checked - a.checked
    //jika ingin false yang pertama maka bisa menggunakan a.checked - b.checked
    sortedItems = items.slice().sort((a, b) => a.checked - b.checked) ;   
  }

  return (
    <>
      <div className="list">
        <ul>
          {
            sortedItems.map((item) =>
              <Item key={item.id} item={item} onDeleteItem={onDeleteItem} onToggleItem={onToggleItem} />   // panggil onDeleteItem dan onToggleItem agar dapat digunakan di component <Item/>
            )
          }
        </ul>
      </div>
      
      <div className="actions">

        {/* select digunakan untuk mengurutkan data, dan data yang diurutkan berdasarkan value pada option*/}
        <select value={sortBy} onChange={(e) => setsortBy(e.target.value)}> 
          <option value="input">Urutkan berdasarkan urutan input</option>
          <option value="name">Urutkan berdasarkan nama barang</option>
          <option value="checked">Urutkan berdasarkan ceklis</option>
        </select>
        
        <button onClick={onClearItems}>Bersihkan Daftar</button>
      </div>
    </>
  )
}

export default GroceryList ;