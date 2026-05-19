import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';

export default function Hajo() {
    const [hajo, setHajo] = useState([]);
    const {nev} = useParams({})

    useEffect(() => {
      fetch("https://localhost:7074/api/Hajo/ByName/"+nev)
        .then((res) => res.json())
        .then((hajo) => setHajo(hajo));
   }, []);
  
    return (
      <div>     
        <div class="card" style={{width: "18rem"}}>             
            <div class="card-body">
                <h5 class="card-title">{hajo.nev}</h5>
                <p class="card-text">{hajo.osztaly}</p>
                <p class="card-text">{hajo.felavatva}</p>
                <p class="card-text">{hajo.agyukSzama}</p>
                <p class="card-text">{hajo.kaliber}</p>
                <p class="card-text">{hajo.vizkiszoritas}</p>
            </div>
            <Link to="/"><button class="btn btn-outline-success me-2" type="button">Vissza a csatahajókhoz</button></Link>
        </div>
      </div>
    );
}
