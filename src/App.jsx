import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const API = "https://backend-project-y9ve.onrender.com/api/products";
  const [products, setProducts] = useState([]);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  const [editId, setEditId] = useState(null);

  // GET ALL PRODUCTS
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data.products);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ADD PRODUCT
  const addProduct = async () => {
    try {
      await axios.post("http://localhost:5000/api/products", {
        title,
        price,
        description,
        category,
        image,
      });

      clearForm();
      fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };

  // DELETE PRODUCT
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };

  // LOAD DATA INTO FORM
  const editProduct = (product) => {
    setEditId(product.id);
    setTitle(product.title);
    setPrice(product.price);
    setDescription(product.description);
    setCategory(product.category);
    setImage(product.image);
  };

  // UPDATE PRODUCT
  const updateProduct = async () => {
    try {
      await axios.put(`http://localhost:5000/api/products/${editId}`, {
        title,
        price,
        description,
        category,
        image,
      });

      clearForm();
      fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };

  // CLEAR FORM
  const clearForm = () => {
    setEditId(null);
    setTitle("");
    setPrice("");
    setDescription("");
    setCategory("");
    setImage("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products CRUD</h1>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Image"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      <br /><br />

      {editId ? (
        <button onClick={updateProduct}>Update Product</button>
      ) : (
        <button onClick={addProduct}>Add Product</button>
      )}

      <hr />

      <h2>All Products</h2>

      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid gray",
            marginBottom: "15px",
            padding: "10px",
          }}
        >
          <h3>{product.title}</h3>

          <p>Price : ₹{product.price}</p>

          <p>{product.description}</p>

          <p>{product.category}</p>

          <p>{product.image}</p>

          <button onClick={() => editProduct(product)}>
            Edit
          </button>

          <button
            onClick={() => deleteProduct(product.id)}
            style={{ marginLeft: "10px" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;