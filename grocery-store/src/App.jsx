import React from "react";
import ProductList from "./components/ProductList";

import rice from "./assets/rice.jpeg";
import milk from "./assets/milk.jpeg";
import apple from "./assets/apple.jpeg";

const App = () => {
  const products = [
    { name: "Basmati Rice", price: 800, discount: 50, availability: true, image: rice },
    { name: "Fresh Milk", price: 60, discount: 0, availability: false, image: milk },
    { name: "Apple", price: 200, discount: 20, availability: true, image: apple }
  ];

  return (
    <div>
      <h1>🛒 Online Grocery Store</h1>
      <ProductList products={products} />
    </div>
  );
};

export default App;

