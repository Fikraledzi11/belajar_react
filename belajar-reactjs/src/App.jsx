// import Profile from "./Profile";
// import Header from "./Header";
// import Footer from "./Footer";


// function App(){
//   return (
//     <div>
//       <Header />
//       <Profile name="FIKRAL" role="Frontend Develpoer" email="user@gmail.com" age="19" />
//       <Footer />
//     </div>
//   );
// }

// export default App;





// import { useState } from "react";

// function App() {
//   const [count, setCount ] = useState(0);
//   const [showText, setShowText] = useState("true");

//   const reset = () => {
//     setCount(0);
//     setShowText(true);
//   };

//   return (
//     <div>
//       <p>NIlai count: {count}</p>
//       {showText && <p>Teks ini bisa mucul dan menghilang</p>}
//       <button onClick={() => setCount(count + 1)}>Tambah</button>
//       <button onClick={() => setShowText(!showText)}>Toggle teks</button>
//       <button onClick={reset}>Reset</button>

//       <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
//       <p>Nama : {name}</p>
//     </div>
//   );
// }

// export default App;



// import { useState } from "react";

// function App() {
//   const [item, setItem] = useState([
//     "Belajar React", 
//     "Mengerjakan Praktikum",
//     "Review Materi"]);

//     const [showList, setShowList] = useState(true);
//     return(
//       <div>
//         <h3>Daftar Aktivitas</h3>
//         <ul>
//           {item.map((item, index) => ( <li key={index}>{item}</li>))}        
//         </ul>
//       </div>
//     );
// }

// export default App;



// import { useState } from "react";

// function App() {

//   const [showList, setShowList] = useState(true);
//   const [items, setItems] = useState([
//     "Belajar React",
//     "Mengerjakan Praktikum",
//     "Review Materi"
//   ]);

//   return (
//     <div>
//       <h3>Daftar Aktivitas</h3>

//       {showList && (
//         <ul>
//           {items.map((item, index) => (
//             <li key={index}>{item}</li>
//           ))}
//         </ul>
//       )}

//       {items.length === 0 ? (
//         <p>Data tidak tersedia</p>
//       ) : (
//         <p>Jumlah aktivitas: {items.length}</p>
//       )}

//       <button onClick={() => setShowList(!showList)}>
//         {showList ? "Sembunyikan" : "Tampilkan"}
//       </button>
//     </div>
//   );
// }

// export default App;



// import { useState } from "react";

// function App() {
//   const [items, setItems] = useState([
//     "Belajar React",
//     "Mengerjakan Praktikum",
//     "Review Materi"
//   ]);

//   const addItem = () => {
//     setItems([...items, "Aktivitas Baru"]);
//   };

  
//   const removeItem = (index) => {
//     const newItems = items.filter((_, i) => i !== index);
//     setItems(newItems);
//   };

//   return (
//     <div>
//       <h3>Daftar Aktivitas</h3>

//       {items.length === 0 ? (
//         <p>Data tidak tersedia</p>
//       ) : (
//         <ul>
//           {items.map((item, index) => (
//             <li key={index}>
//               {item}{" "}
//               <button onClick={() => removeItem(index)}>Hapus</button>
//             </li>
//           ))}
//         </ul>
//       )}

//       <p>Jumlah aktivitas: {items.length}</p>

//       <button onClick={addItem}>Tambah Aktivitas</button>


//       {items.length > 3 && <p>Wah, aktivitasmu sudah banyak!</p>}
//     </div>
//   );
// }

// export default App;
import { useState } from "react";
import ActivityItem from "./ActivityItem";

function App() {

  const [activities, setActivities] = useState([
    "Belajar React",
    "Mengerjakan Praktikum"
  ]);
  const [newActivity, setNewActivity] = useState("");


  const addActivity = () => {
    if (newActivity.trim() !== "") {
      setActivities([...activities, newActivity]);
      setNewActivity("");
    }
  };


  const removeActivity = (index) => {
    const updated = activities.filter((_, i) => i !== index);
    setActivities(updated);
  };

 
  const resetActivities = () => {
    setActivities([]);
  };

  return (
    <div>
      <h2>Daftar Aktivitas Mahasiswa</h2>

    
      {activities.length === 0 ? (
        <p>Belum ada aktivitas</p>
      ) : (
        <ul>
          {activities.map((act, i) => (
            <ActivityItem
              key={i}
              name={act}
              onDelete={() => removeActivity(i)}
            />
          ))}
        </ul>
      )}

      <p>Jumlah aktivitas: {activities.length}</p>

      
      <input
        type="text"
        value={newActivity}
        onChange={(e) => setNewActivity(e.target.value)}
        placeholder="Masukkan aktivitas baru"
      />
      <button onClick={addActivity}>Tambah</button>
      <button onClick={resetActivities}>Reset Semua</button>
    </div>
  );
}

export default App;


