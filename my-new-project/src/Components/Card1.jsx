import React from 'react'
import Photo from '../assets/box4_image.jpg'
export default function Card1({Heading ="Smartphone",Processor="Snapdragon 8 Gen 1",Battery="5000 mAh Battery with 45W Fast Charging",Camera="108MP QuadCamera with 100XSpaceZoom",Display="6.8 OHD+ Dynamic AMOLED 2X 120hz Display"}) {
  return (
    <div className="card">
      <div className="card-content">
        <img className='profilepic' src={Photo} alt='profile pic'></img>
        <h2>{Heading}</h2>
        <ul>
          <li>{Display}</li>
          <li>{Camera}</li>
          <li>{Processor}</li>
          <li>{Battery}</li>
        </ul>
    </div>
    </div>
  )
}
