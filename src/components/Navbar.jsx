// import React, { useState, useEffect } from 'react';
// import { FaSearch, FaShoppingCart, FaUser, FaBook } from 'react-icons/fa';
// import { Link, useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import Modal from './Modal';
// import Register from './Register';
// import Login from './Login';
// import { setSearchTerm } from '../redux/productSlice';

// const Navbar = () => {
//   const [isModelOpen, setIsModelOpen] = useState(false);
//   const [isLogin, setIsLogin] = useState(true);
//   const [search, setSearch] = useState('');
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const checkLogin = () => {
//       const user = localStorage.getItem('user');
//       setIsLoggedIn(!!user);
//     };

//     checkLogin();
//     window.addEventListener('login-status-change', checkLogin);
//     return () => {
//       window.removeEventListener('login-status-change', checkLogin);
//     };
//   }, []);

//   const openSignUp = () => {
//     setIsLogin(false);
//     setIsModelOpen(true);
//   };

//   const openLogin = () => {
//     setIsLogin(true);
//     setIsModelOpen(true);
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     dispatch(setSearchTerm(search));
//     navigate('/filter-data');
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     localStorage.removeItem('access_token');
//     setIsLoggedIn(false);
//     window.dispatchEvent(new Event('login-status-change'));
//     alert('You have been logged out.');
//     navigate('/');
//   };

//   const products = useSelector((state) => state.cart.products);

//   return (
//     <nav className='bg-white shadow-md sticky top-0 z-50'>
//       <div className='container mx-auto px-4 md:px-16 py-4 flex flex-wrap gap-3 justify-between items-center'>

//         <div className='text-lg font-bold flex items-center space-x-2 ml-[-19px]'>
//           <FaBook className="text-gray-700 text-3xl" />
//           <Link to="/">Welcome To-Kitty Perry</Link>
//         </div>

//         <div className='relative flex-1 mx-4'>
//           <form onSubmit={handleSearch}>
//             <input
//               type='text'
//               placeholder='Search product'
//               className='w-full border py-2 px-4'
//               onChange={(e) => setSearch(e.target.value)}
//             />
//             <FaSearch className='absolute top-3 right-3 text-red-500' />
//           </form>
//         </div>

//         <div className='flex items-center space-x-4'>
//           <Link to='/cart' className='relative'>
//             <FaShoppingCart className='text-lg' />
//             {products.length > 0 && (
//               <span className='absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center'>
//                 {products.length}
//               </span>
//             )}
//           </Link>

//           {isLoggedIn ? (
//             <button className='text-red-600 font-bold' onClick={handleLogout}>
//               Logout
//             </button>
//           ) : (
//             <button className='hidden md:block' onClick={openLogin}>
//               Login | Register
//             </button>
//           )}

//           <button className='block md:hidden'>
//             <FaUser />
//           </button>
//         </div>
//       </div>

//       <div className='flex items-center justify-center space-x-10 py-2 text-sm font-bold'>
//         <Link to='/' className='hover:underline'>Home</Link>
//         <Link to='/shop' className='hover:underline'>Shop</Link>
//         <Link to='/about' className='hover:underline'>About</Link>
//         <Link to='/contact' className='hover:underline'>Contact</Link>
//       </div>

//       <Modal isModelOpen={isModelOpen} setIsModelOpen={setIsModelOpen}>
//         {isLogin ? (
//           <Login openSignUp={openSignUp} setIsModelOpen={setIsModelOpen} />
//         ) : (
//           <Register openLogin={openLogin} />
//         )}
//       </Modal>
//     </nav>
//   );
// };

// export default Navbar;





// import React, { useState, useEffect } from 'react';
// import { FaSearch, FaShoppingCart, FaUser, FaBook } from 'react-icons/fa';
// import { Link, useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import Modal from './Modal';
// import Register from './Register';
// import Login from './Login';
// import { setSearchTerm } from '../redux/productSlice';

// const Navbar = () => {
//   const [isModelOpen, setIsModelOpen] = useState(false);
//   const [isLogin, setIsLogin] = useState(true);
//   const [search, setSearch] = useState('');
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const checkLogin = () => {
//       const user = localStorage.getItem('user');
//       setIsLoggedIn(!!user);
//     };

//     checkLogin();
//     window.addEventListener('login-status-change', checkLogin);
//     return () => {
//       window.removeEventListener('login-status-change', checkLogin);
//     };
//   }, []);

//   // ---------- ADDED: listen for global 'open-login-modal' event ----------
//   useEffect(() => {
//     const openHandler = (e) => {
//       // If event.detail contains { openSignup: true } we open signup view
//       if (e?.detail?.openSignup) {
//         setIsLogin(false);
//       } else {
//         setIsLogin(true);
//       }
//       setIsModelOpen(true);
//     };

//     window.addEventListener('open-login-modal', openHandler);
//     return () => window.removeEventListener('open-login-modal', openHandler);
//   }, []);
//   // ---------------------------------------------------------------------

//   const openSignUp = () => {
//     setIsLogin(false);
//     setIsModelOpen(true);
//   };

//   const openLogin = () => {
//     setIsLogin(true);
//     setIsModelOpen(true);
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     dispatch(setSearchTerm(search));
//     navigate('/filter-data');
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     localStorage.removeItem('access_token');
//     setIsLoggedIn(false);
//     window.dispatchEvent(new Event('login-status-change'));
//     alert('You have been logged out.');
//     navigate('/');
//   };

//   const products = useSelector((state) => state.cart.products);

//   const handleInputChange = (e) => {
//   const value = e.target.value;
//   setSearch(value);

//   // dispatch immediately so FilterData updates as user types / clears
//   dispatch(setSearchTerm(value));
//   };

//   return (
//     <nav className='bg-white shadow-md sticky top-0 z-50'>
//       <div className='container mx-auto px-4 md:px-16 py-4 flex flex-wrap gap-3 justify-between items-center'>

//         <div className='text-lg font-bold flex items-center space-x-2 ml-[-19px]'>
//           <FaBook className="text-gray-700 text-3xl" />
//           <Link to="/">Welcome To-Kitty Perry</Link>
//         </div>

//         <div className='relative flex-1 mx-4'>
//           <form onSubmit={handleSearch}>
//             {/* <input
//               type='text'
//               placeholder='Search product'
//               className='w-full border py-2 px-4'
//               onChange={(e) => setSearch(e.target.value)}
//             /> */}

//             <input
//   type='text'
//   placeholder='Search product'
//   className='w-full border py-2 px-4'
//   value={search}
//   onChange={handleInputChange}
// />

//             <FaSearch className='absolute top-3 right-3 text-red-500' />
//           </form>
//         </div>

//         <div className='flex items-center space-x-4'>
//           {/* <Link to='/cart' className='relative'>
//             <FaShoppingCart className='text-lg' />
//             {products.length > 0 && (
//               <span className='absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center'>
//                 {products.length}
//               </span>
//             )}
//           </Link> */}

//           <button
//   type="button"
//   className="relative"
//   aria-label="Open cart"
//   onClick={() => {
//     const user = localStorage.getItem('user');
//     if (!user) {
//       // user not logged in -> open the existing login/signup modal
//       window.dispatchEvent(new CustomEvent('open-login-modal', {
//         detail: { openSignup: false }
//       }));
//       return;
//     }
//     // user logged in -> navigate to cart page
//     navigate('/cart');
//   }}
// >
//   <FaShoppingCart className='text-lg' />
//   {products.length > 0 && (
//     <span className='absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center'>
//       {products.length}
//     </span>
//   )}
// </button>


//           {isLoggedIn ? (
//             <button className='text-red-600 font-bold' onClick={handleLogout}>
//               Logout
//             </button>
//           ) : (
//             <button className='hidden md:block' onClick={openLogin}>
//               Login | Register
//             </button>
//           )}

//           <button className='block md:hidden'>
//             <FaUser />
//           </button>
//         </div>
//       </div>

//       <div className='flex items-center justify-center space-x-10 py-2 text-sm font-bold'>
//         <Link to='/' className='hover:underline'>Home</Link>
//         <Link to='/shop' className='hover:underline'>Shop</Link>
//         <Link to='/about' className='hover:underline'>About</Link>
//         <Link to='/contact' className='hover:underline'>Contact</Link>
//       </div>

//       <Modal isModelOpen={isModelOpen} setIsModelOpen={setIsModelOpen}>
//         {isLogin ? (
//           <Login openSignUp={openSignUp} setIsModelOpen={setIsModelOpen} />
//         ) : (
//           <Register openLogin={openLogin} />
//         )}
//       </Modal>
//     </nav>
//   );
// };

// export default Navbar;


import React, { useState, useEffect, useRef } from 'react';
import { FaSearch, FaShoppingCart, FaUser, FaBook } from 'react-icons/fa';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Modal from './Modal';
import Register from './Register';
import Login from './Login';
import { setSearchTerm } from '../redux/productSlice';

const Navbar = () => {
  const [isModelOpen, setIsModelOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [search, setSearch] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const prevPathRef = useRef(null); // stores previous path when user begins searching

  useEffect(() => {
    const checkLogin = () => {
      const user = localStorage.getItem('user');
      setIsLoggedIn(!!user);
    };

    checkLogin();
    window.addEventListener('login-status-change', checkLogin);
    return () => {
      window.removeEventListener('login-status-change', checkLogin);
    };
  }, []);

  // listen for global open-login-modal event (keeps your previous behavior)
  useEffect(() => {
    const openHandler = (e) => {
      if (e?.detail?.openSignup) {
        setIsLogin(false);
      } else {
        setIsLogin(true);
      }
      setIsModelOpen(true);
    };

    window.addEventListener('open-login-modal', openHandler);
    return () => window.removeEventListener('open-login-modal', openHandler);
  }, []);

  const openSignUp = () => {
    setIsLogin(false);
    setIsModelOpen(true);
  };

  const openLogin = () => {
    setIsLogin(true);
    setIsModelOpen(true);
  };

  // --- NEW: handle input changes, persist previous page, and navigate/restore ---
  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearch(value);

    // update product slice filter immediately
    dispatch(setSearchTerm(value));

    // when user starts typing (non-empty)
    if (value.trim() !== '') {
      // store where we started searching (only set once per search session)
      if (!prevPathRef.current) prevPathRef.current = location.pathname;
      // navigate to filter-data if not already there
      if (location.pathname !== '/filter-data') navigate('/filter-data');
      return;
    }

    // when input becomes empty -> return to previous page (if we have one)
    if (value.trim() === '') {
      if (prevPathRef.current && location.pathname === '/filter-data') {
        navigate(prevPathRef.current);
      }
      // reset stored prev path so next search will re-record
      prevPathRef.current = null;
    }
  };
  // ---------------------------------------------------------------------------

  const handleSearch = (e) => {
    e.preventDefault();
    // If you still want submit to behave (optional), keep this:
    // dispatch(setSearchTerm(search));
    // navigate('/filter-data');
    // But using handleInputChange means live filtering is handled already.
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('access_token');
    localStorage.removeItem('cart'); // optional: clear persisted cart if you want
    setIsLoggedIn(false);
    window.dispatchEvent(new Event('login-status-change'));
    alert('You have been logged out.');
    navigate('/');
  };

  const products = useSelector((state) => state.cart.products);

  return (
    <nav className='bg-white shadow-md sticky top-0 z-50'>
      <div className='container mx-auto px-4 md:px-16 py-4 flex flex-wrap gap-3 justify-between items-center'>

        <div className='text-lg font-bold flex items-center space-x-2 ml-[-19px]'>
          <FaBook className="text-gray-700 text-3xl" />
          <Link to="/">Welcome To-Kitty Perry</Link>
        </div>

        <div className='relative flex-1 mx-4'>
          <form onSubmit={handleSearch}>
            <input
              type='text'
              placeholder='Search product'
              className='w-full border py-2 px-4'
              value={search}
              onChange={handleInputChange}
            />
            <FaSearch className='absolute top-3 right-3 text-red-500' />
          </form>
        </div>

        <div className='flex items-center space-x-4'>
          <button
            type="button"
            className="relative"
            aria-label="Open cart"
            onClick={() => {
              const user = localStorage.getItem('user');
              if (!user) {
                window.dispatchEvent(new CustomEvent('open-login-modal', {
                  detail: { openSignup: false }
                }));
                return;
              }
              navigate('/cart');
            }}
          >
            <FaShoppingCart className='text-lg' />
            {products.length > 0 && (
              <span className='absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center'>
                {products.length}
              </span>
            )}
          </button>

          {isLoggedIn ? (
            <button className='text-red-600 font-bold' onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <button className='hidden md:block' onClick={openLogin}>
              Login | Register
            </button>
          )}

          <button className='block md:hidden'>
            <FaUser />
          </button>
        </div>
      </div>

      <div className='flex items-center justify-center space-x-10 py-2 text-sm font-bold'>
        <Link to='/' className='hover:underline'>Home</Link>
        <Link to='/shop' className='hover:underline'>Shop</Link>
        <Link to='/about' className='hover:underline'>About</Link>
        <Link to='/contact' className='hover:underline'>Contact</Link>
      </div>

      <Modal isModelOpen={isModelOpen} setIsModelOpen={setIsModelOpen}>
        {isLogin ? (
          <Login openSignUp={openSignUp} setIsModelOpen={setIsModelOpen} />
        ) : (
          <Register openLogin={openLogin} />
        )}
      </Modal>
    </nav>
  );
};

export default Navbar;
