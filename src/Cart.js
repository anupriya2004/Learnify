import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom"
import axios from 'axios';
import Back from './components/common/back/Back';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [removeButtonHover, setRemoveButtonHover] = useState(false); // State for hover effect

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const response = await axios.get('http://localhost:3001/cart');
        setCartItems(response.data);
      } catch (error) {
        console.error('Error fetching cart items', error);
      }
    };

    fetchCartItems();
  }, []);

  const handleRemoveItem = async (itemId) => {
    try {
      await axios.delete(`http://localhost:3001/cart/${itemId}`);
      setCartItems(cartItems.filter(item => item.id !== itemId)); // Remove item from the local state
    } catch (error) {
      console.error('Error removing item from cart', error);
    }
  };

  const handleMouseEnter = () => {
    setRemoveButtonHover(true);
  };

  const handleMouseLeave = () => {
    setRemoveButtonHover(false);
  };

  return (
    <div style={styles.container}>
      <Back style={styles.header} title="Your Cart"/>
      {cartItems.length === 0 ? (
        <p style={styles.emptyCart}>Your cart is empty.<br/><Link to= "/courses"><button>Start Buying</button></Link></p>
      ) : (
        <ul style={styles.itemList}>
          {cartItems.map(item => (
            <li key={item.id} style={styles.item}>
              <span style={styles.itemText}>
                {item.coursesName} - ${item.priceAll}
              </span>
              <button
                onClick={() => handleRemoveItem(item.id)}
                style={removeButtonHover ? { ...styles.removeButton, ...styles.removeButtonHover } : styles.removeButton}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      {cartItems.length > 0 && (
        <div style={styles.totalContainer}>
          <h3 style={styles.total}>
            Total: ${cartItems.reduce((total, item) => total + parseFloat(item.priceAll.slice(1)), 0).toFixed(2)}
          </h3>
          <button style={styles.checkoutButton} onClick={() => alert('Proceed to checkout')}>
            Checkout
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    textAlign: 'center',
    fontSize: '2em',
    marginBottom: '20px',
  },
  emptyCart: {
    textAlign: 'center',
    fontSize: '1.2em',
    color: '#888',
  },
  itemList: {
    listStyleType: 'none',
    padding: 0,
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px',
    borderBottom: '1px solid #ddd',
    marginBottom: '10px',
  },
  itemText: {
    fontSize: '1.1em',
  },
  removeButton: {
    backgroundColor: '#f44336',
    color: 'white',
    border: 'none',
    padding: '8px 15px',
    cursor: 'pointer',
    fontSize: '1em',
    borderRadius: '5px',
    transition: 'background-color 0.3s',
  },
  removeButtonHover: {
    backgroundColor: '#d32f2f',
  },
  totalContainer: {
    marginTop: '20px',
    textAlign: 'center',
  },
  total: {
    fontSize: '1.5em',
    fontWeight: 'bold',
    marginBottom: '20px',
  },
  checkoutButton: {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '12px 30px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1.2em',
    borderRadius: '5px',
    transition: 'background-color 0.3s',
  },
};

export default Cart;
