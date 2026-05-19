import React from 'react'
import { Link } from 'react-router-dom'

export default function Card({ hajok }) {
    return (
        
            <div class="card" style={{width: "18rem"}}>             
                    <div class="card-body">
                        <Link to={"/hajo/"+hajok.nev}>
                        <h5 class="card-title">{hajok.nev}</h5>
                        </Link>
                    </div>
            </div>
        
    )
}
