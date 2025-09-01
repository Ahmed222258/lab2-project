
import React, { useState } from 'react';
import Child from '../Child/Child';
import '../Child/child.css';

export default function Parent() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Laptop",
      price: 1500,
      category: "Electronics",
      inStock: true
    },
    {
      id: 2,
      name: "Smartphone",
      price: 800,
      category: "Electronics",
      inStock: false
    },
    {
      id: 3,
      name: "Shoes",
      price: 120,
      category: "Fashion",
      inStock: true
    },
    {
      id: 4,
      name: "Coffee Maker",
      price: 90,
      category: "Home Appliances",
      inStock: true
    }
  ]);

  function deleteProduct(id) {
   let clonedproduct=structuredClone(products);
   let filteredProducts=clonedproduct.filter(p=>p.id !== id)
   setProducts(filteredProducts);
  }

  return (
    <div>
      <h2>Parent </h2>

          <div className="card-row">
      {products.map(p => (
        <Child  pro={p} deletefun={deleteProduct} />
      ))}
    </div>
    </div>
  );
}