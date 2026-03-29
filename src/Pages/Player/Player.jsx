import React, { useEffect, useState } from 'react'
import "./Player.css"
import back_arrow_icon from "../../assets/back_arrow_icon.png"
import { useNavigate, useParams } from 'react-router-dom'

    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxNWNlN2RlOTI4NjA3NGYxNDA4NDBiZWNhNDk3YTg2NiIsIm5iZiI6MTc1MzYyNzgxNi44NTYsInN1YiI6IjY4ODYzY2E4Y2Y3MTI2Y2Q1YWY3OGFjYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.OmfAhBumV5Oy839TZOvEuzAaFqe76kjU0d0xr79V7Iw'
        }
    };


function Player() {

    const {id} = useParams()
    const navigate = useNavigate()

    const [apiData,setApiData] = useState({
        name : "",
        key : "" ,
        published_at : "",
        typeof : ""
    })

    useEffect(()=>{
        fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
        .then(res => res.json())
        .then(res => setApiData(res.results[0]))
        .catch(err => console.error(err));

    },[id])

    

  return (
    <div className='player'>
        <img src={back_arrow_icon} alt="" onClick={()=>{navigate("/")}}/>
        <iframe src={`https://www.youtube.com/embed/${apiData.key}`} width="90%" height="90%" title="trailer" allowFullScreen style={{ border: "none" }}></iframe>

        <div className='player-info'>
            <p>{apiData.published_at.slice(0,10)}</p>
            <p>{apiData.name}</p>
            <p>{apiData.type}</p>
        </div>
      
    </div>
  )
}

export default Player 
