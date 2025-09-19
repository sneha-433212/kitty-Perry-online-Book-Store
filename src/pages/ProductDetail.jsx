import React, { useState, useEffect } from 'react';
import { FaCarSide } from 'react-icons/fa';
import { FaQuestion } from 'react-icons/fa6';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { addToCart } from '../redux/cartSlice';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product.products);
  const [product, setProduct] = useState(); 
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const pid = parseInt(id, 10);
    if (Number.isNaN(pid)) {
      setProduct(null);
      return;
    }

    
    const newProduct =
      products && products.length ? products.find((product) => product.id === pid) : undefined;

    if (newProduct) {
      setProduct(newProduct);
      try {
       
        localStorage.setItem('lastViewedProduct', JSON.stringify(newProduct));
      } catch (err) {
        
      }
      return;
    }

    
    try {
      const saved = localStorage.getItem('lastViewedProduct');
      if (saved) {
        const parsed = JSON.parse(saved);
        
        if (parsed && (parsed.id === pid || parsed.id === Number(pid))) {
          setProduct(parsed);
          return;
        }
      }
    } catch (err) {
      
    }

 
    setProduct(null);
  }, [id, products]);

  
  if (product === undefined) return <div>Loading...</div>;


  if (product === null)
    return (
      <div className="container mx-auto py-8 px-4 md:px-16 lg:px-24">
        <p className="text-center text-lg font-semibold">Product not found.</p>
        <div className="text-center mt-4">
          <button
            onClick={() => navigate('/shop')}
            className="bg-gray-700 text-white px-4 py-2 rounded"
          >
            Back to Shop
          </button>
        </div>
      </div>
    );

  const handleAddToCart = () => {
    const qty = Number(quantity) || 1;
    dispatch(addToCart({ ...product, quantity: qty }));
    alert(`${product.name} (x${qty}) added to cart!`);
    const user = localStorage.getItem('user');
    if (user) {
      navigate('/cart');
    }
  };

  return (
    <div className='container mx-auto py-8 px-4 md:px-16 lg:px-24'>
    
      <button
        onClick={() => navigate('/')}
        className='mb-4 bg-gray-700 text-white px-4 py-2 rounded hover:bg-yellow-600'
      >
        ← Back
      </button>

      <div className='flex flex-col md:flex-row gap-x-16'>
        <div className='md:w-1/2 py-4 shadow-md md:px-8 h-96 flex justify-center items-center'>
          <img
            src={product.image}
            alt={product.name}
            className='h-full object-contain'
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/300x450?text=No+Image';
            }}
          />
        </div>

        {/* Product info */}
        <div className='md:w-1/2 p-4 shadow-md md:p-16 flex flex-col items-center gap-y-2'>
          <h2 className='text-3xl font-semibold mb-2'>{product.name}</h2>
          <p className='text-xl font-semibold text-gray-800 mb-4'>${product.price}</p>

          <div className='flex items-center mb-4 gap-x-2'>
            <input
              id='quantity'
              type='number'
              className='border p-1 w-16'
              value={quantity}
              min={1}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            />
            <button
              onClick={handleAddToCart}
              className='bg-green-800 text-white py-1.5 px-4 hover:bg-red-800'
            >
              Add to Cart
            </button>
          </div>

          <div className='flex flex-col gap-y-4 mt-4'>
            <p className='flex items-center'>
              <FaCarSide className='mr-1' />
              Delivery and Return
            </p>

            <p className='flex items-center'>
              <FaQuestion className='mr-1' />
              Ask a Question
            </p>
          </div>
        </div>
      </div>

      <div className='mt-6'>
        <h3 className='text-xl font-bold mb-2'>Product Description</h3>
        <p>Product description will go here.</p>
      </div>
    </div>
  );
};

export default ProductDetail;



