import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../../css/ProductsAdmin.css';
import HeaderAdmin from '../../components/HeaderAdmin';
import Footer from '../../components/Footer';
import userIcon from '../../assets/Users.png';
import SideNav from '../../components/SideNav';
import ProductTable from '../../components/ProductTable';
import '../../css/UserManagement.css';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ProductsAdmin = () => {
    const [products, setProducts] = useState([]);
    const [sortOption, setSortOption] = useState('productName');
    const [modalOpen, setModalOpen] = useState(false);
    const [editProduct, setEditProduct] = useState(null);
    const [editPrice, setEditPrice] = useState('');
    const [editStock, setEditStock] = useState('');
    const [sortOrder, setSortOrder] = useState('asc');

    useEffect(() => {
        axios.get('http://localhost:3000/api/products')
            .then(res => setProducts(res.data))
            .catch(err => console.error(err));
    }, []);

    const handleEdit = (product) => {
        setEditProduct(product);
        setEditPrice(product.productPrice);
        setEditStock(product.productQuantity);
        setModalOpen(true);
    };

    const handleDelete = (productId) => {
        axios.delete(`http://localhost:3000/api/products/${productId}`)
            .then(res => {
                setProducts(products.filter(product => product.productId !== productId));
                toast.success('Product deleted successfully');
            })
            .catch(err => {
                console.error(err);
                toast.error('Failed to delete product');
            });
    };

    const sortedProducts = [...products].sort((a, b) => {
        let compare;
        if (sortOption === 'productName') {
            compare = a.productName.localeCompare(b.productName);
        } else if (sortOption === 'productPrice') {
            compare = a.productPrice - b.productPrice;
        } else if (sortOption === 'productQuantity') {
            compare = a.productQuantity - b.productQuantity;
        } else if (sortOption === 'productType') {
            compare = a.productType.localeCompare(b.productType);
        }

        return sortOrder === 'asc' ? compare : -compare;
    });

    return (
        <div className="products-page">
            <HeaderAdmin />
            <div className="main-content">
                <SideNav />
                <div className="products-bg">
                <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginBottom: '1rem' }}>
                <select 
                            onChange={(e) => setSortOption(e.target.value)}
                            value={sortOption}
                            className="sort-dropdown-admin"
                        >
                            <option value="productName">Sort by Name</option>
                            <option value="productPrice">Sort by Price</option>
                            <option value="productQuantity">Sort by Quantity</option>
                        </select>
                        <select className="sort-dropdown-admin"
                            onChange={(e) => setSortOrder(e.target.value)}
                            value={sortOrder}
                        >
                            <option value="asc">Ascending</option>
                            <option value="desc">Descending</option>
                        </select>
                    </div>
                    <div className="products-container">
                        <ProductTable
                            products={sortedProducts}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    </div>
                </div>
            </div>
            <Footer />
            {modalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2 className="modal-title">EDIT PRODUCT</h2>
                        <div className="modal-field">
                            <label className="modal-label">Price</label>
                            <input
                                className="modal-input"
                                type="number"
                                value={editPrice}
                                onChange={e => setEditPrice(e.target.value)}
                            />
                        </div>
                        <div className="modal-field">
                            <label className="modal-label">Stock</label>
                            <input
                                className="modal-input"
                                type="number"
                                value={editStock}
                                onChange={e => setEditStock(e.target.value)}
                            />
                        </div>
                        <div className="modal-actions">
                            <button
                                className="modal-cancel"
                                onClick={() => setModalOpen(false)}
                            >CANCEL</button>
                            <button
                                className="modal-edit"
                                onClick={async () => {
                                    try {
                                        await axios.put(`http://localhost:3000/api/products/${editProduct.productId}`, {
                                            productPrice: editPrice,
                                            productQuantity: editStock
                                        });
                                        toast.success('Product updated successfully');
                                        setProducts(products.map(p =>
                                            p.productId === editProduct.productId
                                                ? { ...p, productPrice: editPrice, productQuantity: editStock }
                                                : p
                                        ));
                                        setModalOpen(false);
                                    } catch (err) {
                                        toast.error('Failed to update product');
                                    }
                                }}
                            >EDIT</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProductsAdmin;