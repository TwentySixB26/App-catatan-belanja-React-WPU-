import { useState } from "react";


// onAddItem diperoleh dari component <Form /> yang membawa function handleAddItem
function Form({onAddItem}) {

  // menyimpan nama barang yang diinputkan user
  const [name, setName] = useState("");

  // menyimpan total barang yang diinputkan user
  const [quantity, setQuantity] = useState(1);

  // function ini digunakan untuk mengelola ketika user melakukan submit
  function handleSubmit(e) {
    e.preventDefault();     // digunakan untuk mencegah terjadi nya reload pada browser ketika user mengirim sesuatu pada browser 
    
    // guard clause, jika user tidak menginputkan nama barang maka akan akan mengembalikan nilai kosong dan tidak akan mengeksekusi kode dibawahnya
    if(!name) return ;

    
    // name yang pertama itu nama object nya, mungkin bisa diganti dengan nama lain seperti user atau name01
    // name yang kedua itu nama state nya, yaitu name yang diambil dari const name atau dari input yg mempunyai value name. sementara untuk quantity juga sama, yang pertama itu nama object nya, yang kedua itu nama state nya.
    const newItem = {name : name, quantity: quantity,checked : false, id: Date.now()};  


    onAddItem(newItem) ;    // mengirim data baru ke function handleAddItem yang ada di component <App /> untuk menambahkan data baru ke dalam array items
    console.log(newItem)
    setName('') ;         // agar ketika user menekan tombol submit dan data berhasil terkirim input akan kembali kosong
    setQuantity(1) ;      // agar ketika user menekan tombol submit dan data berhasil terkirim quantity akan kembali ke 1
  }


  //1. Array(20)
  //Membuat array dengan panjang 20, tetapi isinya kosong (empty slots).

  //2. [...Array(20)]
  // Spread operator ... akan membuka array kosong tadi.
  // Hasilnya tetap array dengan panjang 20, tetapi slot kosong berubah menjadi undefined.
  // Bayangkan Array(20) = lemari dengan 20 rak kosong, tapi raknya belum dipasang.
  // Sedangkan [...Array(20)] = lemari dengan 20 rak terpasang, tapi semua rak kosong (undefined).
  
  const quantityNum = [...Array(15)].map((_, i) => (
    <option value={i + 1} key={i+1}>{i + 1}</option>
  ));



  return (
    // onSubmit={handleSubmit} digunakan untuk menangkap event ketika user menekan tombol submit pada form dan akan menjalnkan handleSubmit
    <form className="add-form" onSubmit={handleSubmit}>
        <h3>Hari ini belanja apa kita?</h3>
        <div className="form-inputs">


          {/* value={quantity}
            Menjadikan input sebagai controlled component.
            Nilai input selalu mengikuti state React (quantity). 
          */}
          {/* onChange={(e) => setQuantity(e.target.value)}
            Event handler yang dipanggil setiap kali pengguna mengetik.
            e.target.value = isi terbaru dari input.
            setQuantity(...) = update state React dengan isi input.
          */}
          <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
            {/* menampilkan quantity yg dapat dipilih */}
            {quantityNum}
          </select>




          {/* value={name}
            Menjadikan input sebagai controlled component.
            Nilai input selalu mengikuti state React (name). 
          */}
          {/* onChange={(e) => setName(e.target.value)}
            Event handler yang dipanggil setiap kali pengguna mengetik.
            e.target.value = isi terbaru dari input.
            setName(...) = update state React dengan isi input.
          */}
          <input type="text" placeholder="nama barang..." value={name} onChange={(e) => setName(e.target.value)} />
          <button type="submit">Tambah</button>
        </div>
    </form>
  )
}


export default Form ; 