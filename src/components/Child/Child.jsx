import React  from 'react';
import Deletebtn from './Deletebtn';
import './child.css';
export default function Child({pro,deletefun}) {
  console.log(pro);
  let {id, name, price, category, inStock} = pro ??
  {}
  return (
    <div className='card'>
<h1>{name}</h1>
<h2>{price}</h2>
<h3>{category}</h3>
<h4>{inStock ? "Available" : "Not Available"}</h4>
<Deletebtn deletefun={deletefun} id={id}/>
    </div>
  );
}
