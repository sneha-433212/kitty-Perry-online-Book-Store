import React, { useEffect, useMemo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import ProductCard from '../components/ProductCard';
import { setProducts } from '../redux/productSlice';
import { mockData } from '../assets/mockData';
import './shop.css';
import { useLocation } from 'react-router-dom'; 

const Shop = () => {
  const dispatch = useDispatch();
  const productsState = useSelector((state) => state.product);
  const location = useLocation(); 

  const [sortOption, setSortOption] = useState('all'); 
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceMax, setPriceMax] = useState(null);
  const [priceRangeMax, setPriceRangeMax] = useState(null);

  const CATEGORIES = ['All', 'Fiction', 'Romance', 'Mystery', 'Fantasy', 'Kids'];


  useEffect(() => {
    if (!productsState?.products || productsState.products.length === 0) {
      dispatch(setProducts(mockData));
    }
  }, [dispatch, productsState]);

 
  useEffect(() => {
    const qs = new URLSearchParams(location.search);
    const cat = qs.get('category');
    if (cat) {
      
      const decoded = decodeURIComponent(cat);
      const matched = CATEGORIES.includes(decoded) ? decoded : decoded;
      setSelectedCategory(matched);
    }
   
  }, [location.search]); 

  
  const productsWithCategory = useMemo(() => {
    return (productsState?.products || []).map((p, idx) => {
      const catIndex = (idx % (CATEGORIES.length - 1)) + 1;
      const category = CATEGORIES[catIndex] || 'Fiction';
      return { ...p, category };
    });
  }, [productsState, CATEGORIES]);

  
  useEffect(() => {
    if (!productsWithCategory || productsWithCategory.length === 0) return;
    const max = Math.ceil(
      productsWithCategory.reduce((mx, p) => Math.max(mx, Number(p.price || 0)), 0)
    );
    setPriceRangeMax(max);
    setPriceMax((prev) => (prev === null ? max : prev));
  }, [productsWithCategory]);

 
  const resetFilters = () => {
    setSelectedCategory('All');
    setPriceMax(priceRangeMax);
    setSortOption('all');
  };

 
  const onSortChange = (e) => {
    const val = e.target.value;
    if (val === 'all') {
      resetFilters(); 
    } else {
      setSortOption(val); 
    }
  };

  
  const filteredAndSorted = useMemo(() => {
    let list = productsWithCategory.slice();

    
    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (priceMax !== null && !isNaN(priceMax) && priceMax < (priceRangeMax || Infinity)) {
      list = list.filter((p) => Number(p.price || 0) <= Number(priceMax));
    }

 
    if (sortOption === 'alpha') {
      list.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    } else if (sortOption === 'price-asc') {
      list.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    } else if (sortOption === 'price-desc') {
      list.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    }
    

    return list;
  }, [productsWithCategory, selectedCategory, priceMax, sortOption, priceRangeMax]);

  return (
    <div className="mx-auto py-12 px-4 md:px-16 lg:px-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
       
        <aside className="hidden md:block md:col-span-3 shop-fixed-sidebar">
          <div className="shop-sidebar-inner">
           
            <div className="shop-sidebar-block">
              <div className="block-inner">
                <h3 className="shop-heading">Categories</h3>
                <ul className="space-y-2 text-sm">
                  {CATEGORIES.map((cat) => (
                    <li key={cat} className="flex items-center">
                      <label className="inline-flex items-center w-full cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          className="form-radio h-4 w-4 text-blue-600"
                          checked={selectedCategory === cat}
                          onChange={() => setSelectedCategory(cat)}
                        />
                        <span className="ml-2">{cat}</span>
                        <span className="ml-auto text-xs text-gray-500 count">
                          {cat === 'All'
                            ? productsWithCategory.length
                            : productsWithCategory.filter((p) => p.category === cat).length}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

        
            <div className="shop-sidebar-block">
              <div className="block-inner">
                <h3 className="shop-heading">Filter by Price</h3>
                <div className="text-sm text-gray-600 mb-2">Max: ${priceMax ?? 0}</div>
                <input
                  type="range"
                  min={0}
                  max={priceRangeMax || 500}
                  value={priceMax ?? (priceRangeMax || 0)}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="shop-price-range"
                />
                <div className="mt-2 flex justify-between text-xs text-gray-500">
                  <span>$0</span>
                  <span>${priceRangeMax ?? 0}</span>
                </div>
                <div className="mt-3 text-right">
                  <button className="text-xs text-green-600 hover:underline" onClick={() => setPriceMax(priceRangeMax)}>
                    Reset Price
                  </button>
                </div>
              </div>
            </div>
          </div>
        </aside>

        
        <main className="col-span-1 md:col-span-9 shop-main">
          <div className="flex items-center justify-between mb-6 header-row">
            <h2 className="font-bold text-lg">ALL BOOKS</h2>
            <div className="flex items-center text-sm text-gray-600">
              <label className="mr-2">Sort by:</label>
              <select value={sortOption} onChange={onSortChange} className="border rounded px-2 py-1 text-sm">
                <option value="all">All (reset)</option>
                <option value="alpha">Alphabetical</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

         
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 product-grid">
            {filteredAndSorted.length === 0 ? (
              <div className="col-span-full text-center text-gray-600 py-20">No products found.</div>
            ) : (
              filteredAndSorted.map((product) => <ProductCard key={product.id} product={product} />)
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Shop;
