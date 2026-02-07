import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";

function AddProduct() {
  const navigate = useNavigate();

  const addProduct = async (product) => {
    await fetch("http://localhost:3001/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    navigate("/products");
  };

  return (
    <div>
      <h1>Add Product</h1>
      <ProductForm onSubmit={addProduct} />
    </div>
  );
}

export default AddProduct;
