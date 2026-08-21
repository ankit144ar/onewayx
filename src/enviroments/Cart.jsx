// import React, { useState, useEffect } from "react";
// import { ReactComponent as CloseIcon } from "../assets/svg/bitcoin-icons_cross-filled.svg";
// import { ReactComponent as AddIcon } from "../assets/svg/add.svg";
// import { ReactComponent as SubtractIcon } from "../assets/svg/minus.svg";
// import { ReactComponent as RemoveIcon } from "../assets/svg/remove-icon.svg";
// import "../style/components/three/Cart.scss";
// import { useNavigate } from "react-router-dom";
// import Spinner from "../helper/Spinner";
// import useAudioContainer from "./gabar/util/useAudioContainer";
// import ApiConfig from "../helper/ApiConfig";
// import { fetchData } from "../fetcher/fetchData";
// import { logEvent } from "./analytic/Analytic";

// function Cart() {
//   const [cartProduct, setCartProducts] = useState();
//   const [isLoading, setLoading] = useState(false);
//   const [cartData, setCardData] = useState([]);
//   const [counter, setCounter] = useState(0);
//   const navigate = useNavigate();
//   let subtotal = 0;
//   const { closeCart, brandId, varID, checkoutURL } = useAudioContainer();

//   useEffect(() => {
//     const cartData = {
//       checkoutId: varID,
//       brandId: brandId,
//     };
//     if (cartData.checkoutId !== null) {
//       async function handleCartData() {
//         setLoading(true);
//         const response = await fetchData(
//           ApiConfig.cart,
//           setLoading,
//           "post",
//           cartData,
//           {}
//         );

//         if (response?.status === 200) {
          
//           setCartProducts(response.data.data.cartItems);
//           setCardData(response.data.data.cartData);
//         } else if (response?.status === 401 || response?.status === 500) {
//           navigate("/login");
//         }
//         setLoading(false);
//       }
//       handleCartData();
//     }
//   }, [counter]);

//   async function removeProduct(data) {
//     const cartData = {
//       checkoutId: varID,
//       nodeIds: data,
//       brandId: brandId,
//     };
//     setLoading(true);
//     const response = await fetchData(
//       ApiConfig.removeItem,
//       setLoading,
//       "post",
//       cartData,
//       {}
//     );
//     if (response?.status === 200) {
//       setCounter(counter + 1);
//     }
//     setLoading(false);
//   }

//   async function updateQuantity(data, val, node) {
//     const cartData = {
//       checkoutId: varID,
//       nodeId: node,
//       quantity: data + val,
//       brandId: brandId,
//     };
//     setLoading(true);
//     const response = await fetchData(
//       ApiConfig.updateQuantity,
//       setLoading,
//       "post",
//       cartData,
//       {}
//     );
//     if (response?.status === 200) {
//       setCounter(counter + 1);
//     }
//     setLoading(false);
//   }

//   function handleCheckout(data) {
//     if(cartProduct.length > 0){
//       cartProduct.map((product, index) => {
//         logEvent(`products_checkout`, {
//             product_name_checkout: product.title,
//             product_uid_checkout: product.variant.id,
//             product_count_checkout: product.quantity,
//         });
//       })
//     }  
//     if (data.length > 0) {
//         window.open(data, '_blank');
//     } else {
//       alert("Please Add product to the cart");
//     }
//     closeCart();
//   }

//   return (
//     <>
//       <div className={`cart-detail-container`}>
//         <div className="close">
//           <div className="close-icon">
//             {" "}
//             <CloseIcon onClick={() => closeCart()} />
//           </div>
//         </div>
//         <div className="cart-detail">
//           <div className="cart-detail-title">
//             <h3>Your Cart</h3>
//           </div>
//           {isLoading && (
//             <div
//               style={{
//                 minHeight: "100px",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//               }}
//             >
//               <Spinner />
//             </div>
//           )}
//           {!isLoading && (
//             <div className="cart-detail-wrapper">
//               {cartProduct &&
//                 cartProduct.map((product, index) => {
//                   subtotal += product.variant.priceV2.amount * product.quantity;
//                   return (
//                     <div
//                       key={index}
//                       className={`prod-wrapper product-${index}`}
//                     >
//                       <div className="prod-det-wrapper">
//                         <div className="prod-img">
//                           <img
//                             src={product.variant.product.images[0].originalSrc}
//                             alt="product_image"
//                           />
//                         </div>
//                         <div className="prod-quantity-wrapper">
//                           <p className="prod-title">{product.title}</p>
//                           <div className="quantity">
//                             <button className="prod-count">
//                               <span className="subtract">
//                                 <SubtractIcon
//                                   onClick={() =>
//                                     updateQuantity(
//                                       product.quantity,
//                                       -1,
//                                       cartData.lineItems.edges[index].node.id
//                                     )
//                                   }
//                                 />
//                               </span>{" "}
//                               <span className="count">{product.quantity}</span>
//                               <span className="add">
//                                 <AddIcon
//                                   onClick={() =>
//                                     updateQuantity(
//                                       product.quantity,
//                                       1,
//                                       cartData.lineItems.edges[index].node.id
//                                     )
//                                   }
//                                 />
//                               </span>
//                             </button>

//                             <div className="delete">
//                               <RemoveIcon
//                                 style={{ cursor: "pointer" }}
//                                 onClick={() =>
//                                   removeProduct(
//                                     cartData.lineItems.edges[index].node.id
//                                   )
//                                 }
//                               />
//                             </div>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="prod-price">
//                         <p className="amount">
//                           £{" "}
//                           {(
//                             product.variant.priceV2.amount * product.quantity
//                           ).toFixed(2)}
//                         </p>
//                       </div>
//                     </div>
//                   );
//                 })}
//             </div>
//           )}

//           <div>
//             <hr />
//             <div className="subtotal">
//               <p>Subtotal</p>
//               <p className="total-amt">£{subtotal.toFixed(2)}</p>
//             </div>
//             <div className="checkout-btn">
//               <button
//               onClick={() => handleCheckout(checkoutURL)}
//               >
//                 Checkout
//               </button>
//               <p className="policy">By pressing Checkout, you agree to our Store Policy.</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Cart;






























































































import React, { useState, useEffect } from "react";
import { ReactComponent as CloseIcon } from "../assets/svg/bitcoin-icons_cross-filled.svg";
import { ReactComponent as AddIcon } from "../assets/svg/add.svg";
import { ReactComponent as SubtractIcon } from "../assets/svg/minus.svg";
import { ReactComponent as RemoveIcon } from "../assets/svg/remove-icon.svg";
import "../style/components/three/Cart.scss";
import { useNavigate } from "react-router-dom";
import Spinner from "../helper/Spinner";
import useAudioContainer from "./gabar/util/useAudioContainer";
import ApiConfig from "../helper/ApiConfig";
import { fetchData } from "../fetcher/fetchData";
import { logEvent } from "./analytic/Analytic";

function Cart() {
  const [cartItems, setCartItems]   = useState([]);   // cartItems[] flat array
  const [cartData, setCartData]     = useState(null); // full cartData object
  const [isLoading, setLoading]     = useState(false);
  const [counter, setCounter]       = useState(0);    // triggers cart refresh

  const navigate = useNavigate();
  const { closeCart, brandId, varID, checkoutURL } = useAudioContainer();

  // ─── Fetch cart on mount and after any update/remove ─────────────────────
  useEffect(() => {
    if (!varID) return;

    async function fetchCart() {
      setLoading(true);
      const response = await fetchData(
        ApiConfig.cart,
        setLoading,
        "post",
        { checkoutId: varID, brandId },
        {}
      );

      if (response?.status === 200) {
        // New structure: response.data.data.cartItems and response.data.data.cartData
        setCartItems(response.data.data.cartItems || []);
        setCartData(response.data.data.cartData   || null);
      } else if (response?.status === 401 || response?.status === 500) {
        navigate("/login");
      }
      setLoading(false);
    }

    fetchCart();
  }, [counter, varID]);

  // ─── Remove a cart line ───────────────────────────────────────────────────
  // nodeIds must be an array of CartLine GIDs: ["gid://shopify/CartLine/..."]
  async function removeProduct(lineId) {
    setLoading(true);
    const response = await fetchData(
      ApiConfig.removeItem,
      setLoading,
      "post",
      { checkoutId: varID, nodeIds: [lineId], brandId },
      {}
    );
    if (response?.status === 200) setCounter(c => c + 1);
    setLoading(false);
  }

  // ─── Update quantity of a cart line ──────────────────────────────────────
  // nodeId is the CartLine GID: "gid://shopify/CartLine/..."
  async function updateQuantity(currentQty, delta, lineId) {
    const newQty = currentQty + delta;
    if (newQty < 1) return; // prevent going below 1; use remove instead

    setLoading(true);
    const response = await fetchData(
      ApiConfig.updateQuantity,
      setLoading,
      "post",
      { checkoutId: varID, nodeId: lineId, quantity: newQty, brandId },
      {}
    );
    if (response?.status === 200) setCounter(c => c + 1);
    setLoading(false);
  }

  // ─── Checkout ─────────────────────────────────────────────────────────────
  // checkoutURL comes from useAudioContainer (set when item was added to cart)
  // Fallback to cartData.checkoutUrl from the cart fetch response
  function handleCheckout() {
    const url = checkoutURL || cartData?.checkoutUrl;

    if (cartItems.length > 0) {
      cartItems.forEach(item => {
        logEvent("products_checkout", {
          product_name_checkout:  item.variant.product.title,
          product_uid_checkout:   item.variant.id,
          product_count_checkout: item.quantity,
        });
      });
    }

    if (url) {
      window.open(url, "_blank");
    } else {
      alert("Please add a product to the cart");
    }
    closeCart();
  }

  // ─── Subtotal: derived from cartData.cost or summed from cartItems ────────
  // Prefer cartData.cost.totalAmount (server-calculated, includes discounts)
  const serverTotal = cartData?.cost?.totalAmount;
  const subtotal = serverTotal
    ? parseFloat(serverTotal.amount)
    : cartItems.reduce(
        (sum, item) => sum + parseFloat(item.variant.price.amount) * item.quantity,
        0
      );
  const currency = serverTotal?.currencyCode || cartItems[0]?.variant?.price?.currencyCode || "";

  return (
    <div className="cart-detail-container">
      <div className="close">
        <div className="close-icon">
          <CloseIcon onClick={() => closeCart()} />
        </div>
      </div>

      <div className="cart-detail">
        <div className="cart-detail-title">
          <h3>Your Cart</h3>
        </div>

        {isLoading && (
          <div style={{ minHeight: "100px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Spinner />
          </div>
        )}

        {!isLoading && (
          <div className="cart-detail-wrapper">
            {cartItems.length === 0 && (
              <p style={{ textAlign: "center", padding: "20px" }}>Your cart is empty.</p>
            )}

            {cartItems.map((item, index) => {
              // New structure: item.id is the CartLine GID (used for update/remove)
              // item.variant.price.amount  (was priceV2.amount)
              // item.variant.product.images[0].src  (was originalSrc)
              const lineId       = item.id;
              const image        = item.variant.product.images?.[0]?.src;
              const productTitle = item.variant.product.title;
              const variantTitle = item.variant.title;
              const price        = parseFloat(item.variant.price.amount);
              const lineTotal    = (price * item.quantity).toFixed(2);

              return (
                <div key={lineId} className={`prod-wrapper product-${index}`}>
                  <div className="prod-det-wrapper">

                    {/* Product image */}
                    <div className="prod-img">
                      {image && <img src={image} alt={productTitle} />}
                    </div>

                    {/* Title, variant, quantity controls */}
                    <div className="prod-quantity-wrapper">
                      <p className="prod-title">{productTitle}</p>
                      {/* Show variant title only if it's not the default "Default Title" */}
                      {variantTitle && variantTitle !== "Default Title" && (
                        <p className="prod-variant">{variantTitle}</p>
                      )}

                      <div className="quantity">
                        <button className="prod-count">
                          <span className="subtract">
                            <SubtractIcon
                              style={{ cursor: "pointer" }}
                              onClick={() => updateQuantity(item.quantity, -1, lineId)}
                            />
                          </span>
                          <span className="count">{item.quantity}</span>
                          <span className="add">
                            <AddIcon
                              style={{ cursor: "pointer" }}
                              onClick={() => updateQuantity(item.quantity, 1, lineId)}
                            />
                          </span>
                        </button>

                        <div className="delete">
                          <RemoveIcon
                            style={{ cursor: "pointer" }}
                            onClick={() => removeProduct(lineId)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Line total price */}
                  <div className="prod-price">
                    <p className="amount">£{lineTotal}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Subtotal + Checkout */}
        <div>
          <hr />
          <div className="subtotal">
            <p>Subtotal</p>
            <p className="total-amt">£{subtotal.toFixed(2)}</p>
          </div>
          <div className="checkout-btn">
            <button
              onClick={handleCheckout}
              disabled={cartItems.length === 0 || isLoading}
            >
              Checkout
            </button>
            <p className="policy">By pressing Checkout, you agree to our Store Policy.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;