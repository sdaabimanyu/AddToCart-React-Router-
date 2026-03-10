import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard/ProductCard";
import Header from "./components/Header/Header";
import Cart from "./components/Cart/Cart";
import { Routes, Route } from "react-router-dom"

/**
 * App Component
 * ----------------
 * - Fetches products from Fake Store API
 * - Manages cart state
 * - Handles add/remove cart logic
 * - Controls cart modal visibility
 */


function App() {

  const [product, setProduct] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  /**
  * Fetch product data on initial render
  */
  useEffect(() => {
    fetchProducts();
  }, [])

  // Fetch products from Fake Store API
  async function fetchProducts() {
    const response = await fetch("https://fakestoreapi.com/products");
    const responseData = await response.json();
    setProduct(responseData);
  }

  /**
  * Add product to cart
  * Prevents duplicate products
  */
  function addToCart(product) {
    const alreadyInCart = cartItems.some(
      item => item.id === product.id
    );

    if (alreadyInCart) {
      alert("Item already added to the cart");
      return;
    }

    setCartItems(prev => [...prev, { ...product, quantity: 1 }]);
  }


  /**
   * Remove product from cart using product id
   */
  function removeFromCart(id) {
    setCartItems(prev => prev.filter(item => item.id !== id));
  }

  function handleIncrement(product) {
    setCartItems(prev =>
      prev.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item)
    )
  }

  function handleDecrement(product) {
    setCartItems(prev =>
      prev.map((item) =>
        item.id === product.id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item))
  }


  return (
    <>
      <section className='bg-white min-h-screen audiowide-regular'>
        <div>
          <Header
            cartCount={cartItems.length}
          />

          <Routes>
            {/* Product List */}
            <Route
              path="/"
              element={
                <div id="products" className="bg-orange-50 shadow-2xl min-h-screen gap-6 m-2 sm:m-3 rounded-md p-6 sm:p-6 md:10 flex justify-center md:justify-evenly gap-y-10  flex-wrap">
                  {product.map((el) =>
                    <ProductCard
                      key={el.id}
                      image={el.image}
                      title={el.title}
                      price={el.price}
                      description={el.description}
                      category={el.category}
                      id={el.id}
                      addToCart={addToCart}
                      product={el} />
                  )}

                </div>
              } />

            <Route
              path="/cart"
              element={
                <Cart
                  cartItemsLength={cartItems.length}
                  cartItems={cartItems}
                  removeFromCart={removeFromCart}
                  handleIncrement={handleIncrement}
                  handleDecrement={handleDecrement}
                />
              }
            />

          </Routes>









        </div>

        {/* Cart Modal */}
        {/* {showModal &&
          } */}
      </section>

    </>
  )
}

export default App