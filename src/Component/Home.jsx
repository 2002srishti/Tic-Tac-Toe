import React, { useState } from 'react'
import '../Style/Home.css'
import Circle from '../assets/Circle.png'
import Cross from '../assets/Cross.png'

let data=['','','','','','','','',''];

function Home() {

  
  let [count,setCount]=useState(0);
  let [lock,setLock] = useState(false);

  const toggle=(e,num) =>{
    if(lock){
      return 0;
    }
    if(count%2===0){
      e.target.innerHTML = `<img src=${Cross} alt="" />`
      // <img src="https://png.pngtree.com/png-vector/20241119/ourmid/pngtree-3d-red-wrong-icon-png-image_14492579.png" alt="" />
      data[num]="x";
      setCount(++count);
    }
    else{
      e.target.innerHTML = `<img src=${Circle}/>`
      data[num]="o";
      setCount(++count);
    }
  }

  return (
    <div className='container'>
        <h1 className='title'> Tik Tak Toe Game In <span>React</span></h1>
        <div className="board">
          <div className="row1">
            <div className="boxes" onClick={(e)=>{toggle(e,0)}}></div>
            <div className="boxes" onClick={(e)=>{toggle(e,1)}}></div>
            <div className="boxes" onClick={(e)=>{toggle(e,2)}}></div>
          </div>
          <div className="row2">
            <div className="boxes" onClick={(e)=>{toggle(e,3)}}></div>
            <div className="boxes" onClick={(e)=>{toggle(e,4)}}></div>
            <div className="boxes" onClick={(e)=>{toggle(e,5)}}></div>
          </div>
          <div className="row3">
            <div className="boxes" onClick={(e)=>{toggle(e,6)}}></div>
            <div className="boxes" onClick={(e)=>{toggle(e,7)}}></div>
            <div className="boxes" onClick={(e)=>{toggle(e,8)}}></div>
          </div>
        </div>
        <button className='reset'>Reset</button>
    </div>
  )
}

export default Home

// import React from 'react'
// import Circle from '../assets/Circle.png'
// function Home() {
//   return (
//     <div>
//       <img src={Circle} alt="" />
//     </div>
//   )
// }

// export default Home

