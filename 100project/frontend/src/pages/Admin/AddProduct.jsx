import { useState } from "react";
import axios from "axios";
import "../../css/AddProduct.css";
import HeaderAdmin from "../../components/HeaderAdmin";
import Footer from "../../components/Footer";
import SideNav from "../../components/SideNav";

const AddProduct = () => {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productType, setProductType] = useState("1"); // 1 for crop, 2 for poultry
  const [productQuantity, setProductQuantity] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [fileName, setFileName] = useState("UPLOAD PIC");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  // Handle image change
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFileName(file.name); // Display file name
      setImage(file);        
      console.log("Selected file:", file);
      
      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  // Function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Validate name length
      if (productName.length < 1 || productName.length > 15) {
        setError("Product name must be between 1 and 15 characters");
        setLoading(false);
        return;
      }

      // Validate description length
      if (productDescription.length < 1 || productDescription.length > 15) {
        setError("Product description must be between 1 and 15 characters");
        setLoading(false);
        return;
      }

      let imageUrl = null;
      if (image) {
        console.log("Preparing to upload image:", image);
        const formData = new FormData();
        formData.append("image", image);

        console.log("Sending upload request...");
        try {
          const uploadResponse = await axios.post("/api/upload", formData, {
            headers: {
              'Content-Type': 'multipart/form-data'
            }
          });
          console.log("Upload response:", uploadResponse.data);
          imageUrl = uploadResponse.data.secure_url;
        } catch (uploadError) {
          console.error("Upload error details:", uploadError.response?.data || uploadError.message);
          throw new Error(uploadError.response?.data?.message || "Failed to upload image");
        }
      }

      console.log("Creating product with image URL:", imageUrl);

      // Create the new product object
      const newProduct = {
        productName,
        productPrice: parseFloat(productPrice),
        productDescription,
        productType: parseInt(productType),
        productQuantity: parseInt(productQuantity),
        productImage: imageUrl
      };

      console.log("Sending product data:", newProduct);

      // Send the product data to the backend
      const response = await axios.post("/api/products", newProduct);
      console.log("Server response:", response.data);

      if (response.data.inserted) {
        // Clear form
        setProductName("");
        setProductPrice("");
        setProductDescription("");
        setProductType("1");
        setProductQuantity("");
        setImage(null);
        setFileName("UPLOAD PIC");
        setImagePreview("");
        alert(`Product added successfully!\nProduct ID: ${response.data.product.productId}\nName: ${response.data.product.productName}`);
      } else {
        setError(response.data.message || "Failed to add product");
      }
    } catch (err) {
      console.error("Error in form submission:", err);
      setError(err.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-page">
      <HeaderAdmin/>
      <div className="main-content">
        <SideNav/>
        <div className="add-product-bg">
          <div className="add-product-container">
            <div className="add-product-form">
              <h2>ADD PRODUCT</h2>
              {error && <div className="error-message">{error}</div>}
          
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="productName">NAME</label>
                    <input
                      type="text"
                      id="productName"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      required
                      maxLength={15}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="productType">TYPE</label>
                    <select
                      id="productType"
                      value={productType}
                      onChange={(e) => setProductType(e.target.value)}
                      required
                      className="form-select"
                    >
                      <option value="1">Crop</option>
                      <option value="2">Poultry</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="productQuantity">STOCK</label>
                    <input
                      type="number"
                      id="productQuantity"
                      value={productQuantity}
                      onChange={(e) => setProductQuantity(e.target.value)}
                      required
                      min="0"
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="productDescription">DESCRIPTION</label>
                  <textarea
                    id="productDescription"
                    value={productDescription}
                    onChange={(e) => setProductDescription(e.target.value)}
                    required
                    maxLength={15}
                    className="form-textarea"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="productPrice">PRICE</label>
                  <input
                    type="number"
                    id="productPrice"
                    value={productPrice}
                    onChange={(e) => setProductPrice(e.target.value)}
                    required
                    min="0"
                    step="0.01"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="productImage">UPLOAD IMAGE</label>
                  <div className="upload-section">
                    <div className="upload-container">
                      <input
                        type="file"
                        id="productImage"
                        required
                        accept="image/*"
                        onChange={handleFileChange}
                        className="file-input"
                      />
                      <div className="upload-icon">{fileName}</div>
                    </div>
                    <div className="image-preview">
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" />
                      ) : (
                        <div className="upload-icon">Preview</div>
                      )}
                    </div>
                  </div>
                </div>

                <button type="submit" className="add-product-btn" disabled={loading}>
                  {loading ? "Adding Product..." : "ADD PRODUCT"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default AddProduct; 