import React from "react";
import Navbar from "../Components/Navbar";
import { useParams } from "react-router-dom";
import ProductGrid from "../Components/ProductGrid";

const Category = () => {
  const { slug } = useParams();
  console.log(slug);
  return (
    <div>
      <Navbar />
      <ProductGrid slug={slug} />
    </div>
  );
};

export default Category;
