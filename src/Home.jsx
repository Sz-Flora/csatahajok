import React, { useEffect, useState } from 'react'
import Card from './Card';

export default function Home() {
    const [hajok, setHajok] = useState([]);

    useEffect(() => {
      fetch("https://localhost:7074/api/Hajo/All")
        .then((res) => res.json())
        .then((hajok) => setHajok(hajok));
   }, []);
  
    return (
      <div className='row'>     
        {hajok.map((hajo) => {
            return <Card key={hajo.id} hajok={hajo}/>;
          })}
      </div>
    );
}
