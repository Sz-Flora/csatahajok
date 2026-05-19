import React, { useEffect, useState } from 'react'
import DenmarkCard from './DenmarkCard';

export default function DenmarkStrait() {
  const [denmark, setDenmark] = useState([]);

    useEffect(() => {
      fetch("https://localhost:7074/api/Csata/Resztvevok/Denmark%20Strait")
        .then((res) => res.json())
        .then((denmark) => setDenmark(denmark));
   }, []);
  return (
    <div>
      <h1>Denmark Strait</h1>
      {denmark.map((hajo) => {
          return <DenmarkCard key={denmark.id} denmark={hajo}/>;
        })}
    </div>
  )
}
