import React from 'react';
import '../css/UserManagement.css'; // reuse user management styles

const ProductTable = ({ products, onEdit, onDelete }) => (
  <div className="user-list" style={{ maxHeight: '500px', overflowY: 'auto' }}>
    <table>
      <thead>
        <tr>
          <th>NAME</th>
          <th>DESC</th>
          <th>TYPE</th>
          <th>PRICE</th>
          <th>STOCK</th>
          <th style={{ paddingLeft: '30px' }}>ACTIONS</th>
        </tr>
      </thead>
      <tbody>
        {products.length === 0 ? (
          <tr>
            <td colSpan="7">No products found</td>
          </tr>
        ) : (
          products.map((product) => (
            <tr key={product.productId}>
              <td>{product.productName}</td>
              <td>{product.productDescription}</td>
              <td>{product.productType === 1 ? "Crop" : "Poultry"}</td>
              <td>P{product.productPrice}</td>
              <td>{product.productQuantity}</td>
              <td>
                <button className="action-button" onClick={() => onEdit(product)}>Edit</button>
                <button className="action-button" style={{marginLeft: '8px', backgroundColor: '#b23a48'}} onClick={() => onDelete(product.productId)}>Delete</button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

export default ProductTable;