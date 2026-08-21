// import React, { useEffect, useState } from "react";
// import { Tooltip } from "@mui/material";
// import AddIcon from "@mui/icons-material/Add";
// import { ReactComponent as SubtractIcon } from "../assets/svg/minus.svg";
// import { ReactComponent as CloseIcon } from "../assets/svg/bitcoin-icons_cross-filled.svg";
// import { ReactComponent as BoxIcon } from "../assets/svg/mage_box-3d.svg";
// import "../style/components/three/ProductDetails2.scss";
// import { useNavigate } from "react-router-dom";
// import { fetchData } from "../fetcher/fetchData";
// import ApiConfig from "../helper/ApiConfig";
// // import Slider from "react-slick";
// // import "slick-carousel/slick/slick.css";
// // import "slick-carousel/slick/slick-theme.css";
// import useAudioContainer from "./gabar/util/useAudioContainer";
// import useSoundStore from "./gabar/ui/AudioFinal/soundStore";
// import playIcon from "../assets/images/audible.png";
// import muteIcon from "../assets/images/muted.png";
// import ModelViewer from "./ModelViewer";
// import { LazyLoadImage } from "react-lazy-load-image-component";
// import "react-lazy-load-image-component/src/effects/blur.css";
// import { logEvent } from "./analytic/Analytic";

// const AddtoCart2 = ({ data, closePopup }) => {
//   const [counterData, changeCounterData] = useState(1);
//   const [selectedImage, setSelectedImage] = useState(0);
//   const [selectedOptions, setSelectedOptions] = useState({});
//   const [selectedVariant, setSelectedVariant] = useState(null);
//   const [isCartLoaded, setCartLoaded] = useState(false);
//   const [isImageActive, setImageActive] = useState(false);

//   useEffect(() => {
//     if (data && data.title && data.product_uid) {
//       logEvent(`products_clicked`, {
//           product_name: data.title,
//           product_id: data.product_uid,
//           product_image: data.productDetail.images[0].src,
//       });
//     }
//   }, [data]);

  

//   const [cartData, setCartData] = useState({
//     checkoutId: "",
//     quantity: counterData,
//     variantId: "",
//   });
//   const navigate = useNavigate();
//   const { brandId, varID, setVarID, setCheckoutURL } = useAudioContainer();
//   const { isMuted, setMuted } = useSoundStore();
//   const [isMuteVisible, setMuteVisibity] = useState(0);
//   const [isUnmuteVisible, setUnMuteVisibility] = useState(1);

//   useEffect(() => {
//     if (isMuted) {
//       setUnMuteVisibility(0);
//       setMuteVisibity(1);
//     } else {
//       setUnMuteVisibility(1);
//       setMuteVisibity(0);
//     }
//   }, [isMuted]);

//   useEffect(() => {
//     if (varID !== null) {
//       setCartData({
//         variantId: "",
//         quantity: counterData,
//         brandId: brandId,
//         checkoutId: varID,
//       });
//     } else {
//       setCartData({
//         variantId: "",
//         quantity: counterData,
//         brandId: brandId,
//       });
//     }
//   }, [counterData, varID]);

//   useEffect(() => {
//     const initialOptions = data?.productDetail?.options.reduce((acc, option) => {
//       acc[option.name.toLowerCase()] = option.values[0];
//       return acc;
//     }, {});
//     setSelectedOptions(initialOptions);
//   }, [data?.productDetail?.options ]);

//   useEffect(() => {
//     updateSelectedVariant();
//   }, [selectedOptions]);

//   const updateOption = (name, value) => {
//     setSelectedOptions((prevState) => ({
//       ...prevState,
//       [name.toLowerCase()]: value,
//     }));
//   };

//   const updateSelectedVariant = () => {
//     changeCounterData(1);
//     const variant = data?.productDetail?.variants.find((variant) => {
//       return Object.keys(selectedOptions).every((key) => {
//         return (
//           variant[`option${Object.keys(selectedOptions).indexOf(key) + 1}`] ===
//           selectedOptions[key]
//         );
//       });
//     });
//     setSelectedVariant(variant);
//   };

//   const incrementCounter = () => {
//     if (
//       counterData < (selectedVariant ? selectedVariant.inventory_quantity : 0)
//     ) {
//       changeCounterData(counterData + 1);
//     }
//   };

//   const decrementCounter = () => {
//     if (counterData > 1) {
//       changeCounterData(counterData - 1);
//     }
//   };

//   const handleAddToBag = async () => {
//     closePopup();
//     const temp = {
//       ...cartData,
//       variantId: `gid://shopify/ProductVariant/${selectedVariant.id}`,
//     };

//     if (selectedVariant && counterData > 0) {
//       setCartLoaded(true);
//       const response = await fetchData(
//         ApiConfig.addToCart,
//         setCartLoaded,
//         "post",
//         temp,
//         {}
//       );
//       setCartLoaded(false);

//       if (response?.status === 401 || response?.status === 500) {
//         navigate("/login");
//       }

//       if (response?.status === 200) {
//         setVarID(response.data.checkout.id);
//         setCheckoutURL(response.data.checkout.webUrl);
//         logEvent(`products_add_to_cart`, {
//           product_uid_cart: selectedVariant.product_id,
//           product_value: counterData,
//       });
//       }
//     }
//   };

//   const settings = {
//     dots: true,
//     infinite: false,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     initialSlide: 0,
//     arrows: false,
//   };

//   return (
//     <div className="product-detail-container2">
//       <div className="product-image-3dModel">
//         {isImageActive ? (
//           <div className="product-big-img">
//             <LazyLoadImage
//               src={data.productDetail.images[selectedImage].src}
//               alt={`Product`}
//               effect="blur"
//               placeholderSrc="placeholder-image.png" 
//             />
            
//           </div>
//         ) : (
//           <div className="model-3d">
//             <ModelViewer path={data.product_3D_model_url} />
//           </div>
//         )}
//         {/* 
//         <div className="product-image-mobile" style={{ display: "none" }}>
//           <Slider {...settings}>
//             {data.productDetail.images.map((data, index) => (
//               <div key={index} className={`img-${index + 1}`}>
//                 <img
//                   src={data.src}
//                   alt="images"
//                   onClick={() => setSelectedImage(index)}
//                 />
//               </div>
//             ))}
//           </Slider>
//           <div
//             className="music_icon"
//             onClick={() => {
//               setMuted(!isMuted);
//             }}
//           >
//             <img
//               className="sound-icon-img hide-selection"
//               style={{
//                 fontSize: 30,
//                 opacity: isUnmuteVisible,
//                 position: "absolute",
//                 zIndex: 10,
//               }}
//               src={play}
//             />
//             <img
//               className="sound-icon-img hide-selection"
//               style={{
//                 fontSize: 30,
//                 opacity: isMuteVisible,
//                 position: "absolute",
//                 zIndex: 11,
//               }}
//               src={pause}
//             />
//           </div>
//         </div> */}

//         <div className="close-icon music_icon">
//           <Tooltip title="Close Dialog">
//             <CloseIcon
//               className="close-dialog-icon"
//               onClick={() => closePopup()}
//               style={{ cursor: "pointer" }}
//             />
//           </Tooltip>
//         </div>

//         <div
//           className="music_icon music_button"
//           onClick={() => {
//             setMuted(!isMuted);
//           }}
//         >
//           <img
//             className="sound-icon-img hide-selection"
//             style={{
//               fontSize: 30,
//               opacity: isUnmuteVisible,
//               position: "absolute",
//               zIndex: 10,
//             }}
//             src={playIcon}
//           />
//           <img
//             className="sound-icon-img hide-selection"
//             style={{
//               fontSize: 30,
//               opacity: isMuteVisible,
//               position: "absolute",
//               zIndex: 11,
//             }}
//             src={muteIcon}
//           />
//         </div>
//       </div>
//       <div className="product-detail">
//         <div className="img-view-model">
//           <div className="product-small-img">
//             {data?.productDetail?.images.map((data, index) => (
//               <div key={index} className={`img-${index + 1}`}>
//                 {/* <img
//                   src={data.src}
//                   alt="images"
//                   onClick={() => {
//                     setSelectedImage(index);
//                     setImageActive(true);
//                   }}
//                 /> */}
//                 <LazyLoadImage
//                   key={index}
//                   src={data.src}
//                   alt={`Product ${index}`}
//                   onClick={() => {
//                     setSelectedImage(index);
//                     setImageActive(true);
//                   }}
//                   effect="blur"
//                   placeholderSrc="placeholder-image.png" // Optional placeholder
//                 />
//               </div>
//             ))}
//           </div>
//           <div className="text-3d" onClick={() => setImageActive(false)}>
//             <BoxIcon />
//             <p>View 3D</p>
//           </div>
//         </div>
//         <h3 className="product-detail-title">{data.title}</h3>
//         <div className="product-data">
//           {data?.productDetail?.options.map((data, index) => (
//             <div key={index} className={`product-${data.name.toLowerCase()}`}>
//               <h3 className="title">{data.name}</h3>
//               <div className={`${data.name.toLowerCase()}-container`}>
//                 {data.name.toLowerCase() === "color" ? (
//                   <div className="product-colors" style={{ display: "flex" }}>
//                     {data.values.map((value, valueIndex) => (
//                       <div
//                         key={valueIndex}
//                         className={`color ${
//                           selectedOptions[data.name.toLowerCase()] === value
//                             ? "selected"
//                             : ""
//                         }`}
//                         style={{ backgroundColor: `${value}` }}
//                         onClick={() => updateOption(data.name, value)}
//                       ></div>
//                     ))}
//                   </div>
//                 ) : (
//                   <div className="container-list">
//                     {data.values.map((value, valueIndex) => (
//                       <button
//                         key={valueIndex}
//                         className={
//                           selectedOptions[data.name.toLowerCase()] === value
//                             ? "selected"
//                             : ""
//                         }
//                         onClick={() => updateOption(data.name, value)}
//                       >
//                         {value}
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>
//           ))}
//           <div className="prod-description">
//             {data?.productDetail?.body_html && 
//             <p
//               dangerouslySetInnerHTML={{ __html: data.productDetail.body_html }}
//             />
// }
//           </div>
//         </div>
//         <div className="prod-price">
//           <p>£{selectedVariant ? selectedVariant.price : "0.00"}</p>
//         </div>
//         <div className="prod-button-container">
//           <button className="prod-count">
//             <span>
//               <SubtractIcon
//                 style={{ cursor: "pointer" }}
//                 onClick={decrementCounter}
//               />
//             </span>
//             <span className="count">{counterData}</span>
//             <span>
//               <AddIcon
//                 style={{ cursor: "pointer" }}
//                 onClick={incrementCounter}
//               />
//             </span>
//           </button>
//           <button className="add-to-bag" onClick={handleAddToBag}>
//             Add to Bag
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AddtoCart2;


























































































































// import React, { useEffect, useState } from "react";
// import { Tooltip } from "@mui/material";
// import AddIcon from "@mui/icons-material/Add";
// import { ReactComponent as SubtractIcon } from "../assets/svg/minus.svg";
// import { ReactComponent as CloseIcon } from "../assets/svg/bitcoin-icons_cross-filled.svg";
// import { ReactComponent as BoxIcon } from "../assets/svg/mage_box-3d.svg";
// import "../style/components/three/ProductDetails2.scss";
// import { useNavigate } from "react-router-dom";
// import { fetchData } from "../fetcher/fetchData";
// import ApiConfig from "../helper/ApiConfig";
// // import Slider from "react-slick";
// // import "slick-carousel/slick/slick.css";
// // import "slick-carousel/slick/slick-theme.css";
// import useAudioContainer from "./gabar/util/useAudioContainer";
// import useSoundStore from "./gabar/ui/AudioFinal/soundStore";
// import playIcon from "../assets/images/audible.png";
// import muteIcon from "../assets/images/muted.png";
// import ModelViewer from "./ModelViewer";
// import { LazyLoadImage } from "react-lazy-load-image-component";
// import "react-lazy-load-image-component/src/effects/blur.css";
// import { logEvent } from "./analytic/Analytic";

// const AddtoCart2 = ({ data, closePopup }) => {
//   const [counterData, changeCounterData] = useState(1);
//   const [selectedImage, setSelectedImage] = useState(0);
//   const [selectedOptions, setSelectedOptions] = useState({});
//   const [selectedVariant, setSelectedVariant] = useState(null);
//   const [isCartLoaded, setCartLoaded] = useState(false);
//   const [isImageActive, setImageActive] = useState(false);

//   // useEffect(() => {
//   //   if (data && data.title && data.product_uid) {
//   //     logEvent(`products_clicked`, {
//   //         product_name: data.title,
//   //         product_id: data.product_uid,
//   //         product_image: data.productDetail.images[0].src,
//   //     });
//   //   }
//   // }, [data]);

  

//   const [cartData, setCartData] = useState({
//     checkoutId: "",
//     quantity: counterData,
//     variantId: "",
//   });
//   const navigate = useNavigate();
//   const { brandId, varID, setVarID, setCheckoutURL } = useAudioContainer();
//   const { isMuted, setMuted } = useSoundStore();
//   const [isMuteVisible, setMuteVisibity] = useState(0);
//   const [isUnmuteVisible, setUnMuteVisibility] = useState(1);

//   useEffect(() => {
//     if (isMuted) {
//       setUnMuteVisibility(0);
//       setMuteVisibity(1);
//     } else {
//       setUnMuteVisibility(1);
//       setMuteVisibity(0);
//     }
//   }, [isMuted]);

//   useEffect(() => {
//     if (varID !== null) {
//       setCartData({
//         variantId: "",
//         quantity: counterData,
//         brandId: brandId,
//         checkoutId: varID,
//       });
//     } else {
//       setCartData({
//         variantId: "",
//         quantity: counterData,
//         brandId: brandId,
//       });
//     }
//   }, [counterData, varID]);

//   // useEffect(() => {
//   //   const initialOptions = data?.productDetail?.options.reduce((acc, option) => {
//   //     acc[option.name.toLowerCase()] = option.values[0];
//   //     return acc;
//   //   }, {});
//   //   setSelectedOptions(initialOptions);
//   // }, [data?.productDetail?.options ]);

//   // useEffect(() => {
//   //   updateSelectedVariant();
//   // }, [selectedOptions]);

//   const updateOption = (name, value) => {
//     setSelectedOptions((prevState) => ({
//       ...prevState,
//       [name.toLowerCase()]: value,
//     }));
//   };

//   // const updateSelectedVariant = () => {
//   //   changeCounterData(1);
//   //   const variant = data?.productDetail?.variants.find((variant) => {
//   //     return Object.keys(selectedOptions).every((key) => {
//   //       return (
//   //         variant[`option${Object.keys(selectedOptions).indexOf(key) + 1}`] ===
//   //         selectedOptions[key]
//   //       );
//   //     });
//   //   });
//   //   setSelectedVariant(variant);
//   // };

//   const incrementCounter = () => {
//     if (
//       counterData < (selectedVariant ? selectedVariant.inventory_quantity : 0)
//     ) {
//       changeCounterData(counterData + 1);
//     }
//   };

//   const decrementCounter = () => {
//     if (counterData > 1) {
//       changeCounterData(counterData - 1);
//     }
//   };

//   const handleAddToBag = async () => {
//     closePopup();
//     const temp = {
//       ...cartData,
//       variantId: `gid://shopify/ProductVariant/${selectedVariant.id}`,
//     };

//     if (selectedVariant && counterData > 0) {
//       setCartLoaded(true);
//       const response = await fetchData(
//         ApiConfig.addToCart,
//         setCartLoaded,
//         "post",
//         temp,
//         {}
//       );
//       setCartLoaded(false);

//       if (response?.status === 401 || response?.status === 500) {
//         navigate("/login");
//       }

//       if (response?.status === 200) {
//         setVarID(response.data.checkout.id);
//         setCheckoutURL(response.data.checkout.webUrl);
//         logEvent(`products_add_to_cart`, {
//           product_uid_cart: selectedVariant.product_id,
//           product_value: counterData,
//       });
//       }
//     }
//   };

//   const settings = {
//     dots: true,
//     infinite: false,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     initialSlide: 0,
//     arrows: false,
//   };

//   return (
//     <div className="product-detail-container2">
//       <div className="product-image-3dModel">
//         {isImageActive ? (
//           <div className="product-big-img">
//             <LazyLoadImage
//               // src={data.productDetail.images[selectedImage].src}
//                src={data.productDetail.images.edges[selectedImage].node.src}
//               alt={`Product`}
//               effect="blur"
//               placeholderSrc="placeholder-image.png" 
//             />
            
//           </div>
//         ) : (
//           <div className="model-3d">
//             <ModelViewer path={data.product_3D_model_url} />
//           </div>
//         )}
    

//         <div className="close-icon music_icon">
//           <Tooltip title="Close Dialog">
//             <CloseIcon
//               className="close-dialog-icon"
//               onClick={() => closePopup()}
//               style={{ cursor: "pointer" }}
//             />
//           </Tooltip>
//         </div>

//         <div
//           className="music_icon music_button"
//           onClick={() => {
//             setMuted(!isMuted);
//           }}
//         >
//           <img
//             className="sound-icon-img hide-selection"
//             style={{
//               fontSize: 30,
//               opacity: isUnmuteVisible,
//               position: "absolute",
//               zIndex: 10,
//             }}
//             src={playIcon}
//           />
//           <img
//             className="sound-icon-img hide-selection"
//             style={{
//               fontSize: 30,
//               opacity: isMuteVisible,
//               position: "absolute",
//               zIndex: 11,
//             }}
//             src={muteIcon}
//           />
//         </div>
//       </div>
//       <div className="product-detail">
//         <div className="img-view-model">
//           <div className="product-small-img">
//             {data?.productDetail?.images?.edges?.map((data, index) => (
//               <div key={index} className={`img-${index + 1}`}>
//                 {/* <img
//                   src={data.src}
//                   alt="images"
//                   onClick={() => {
//                     setSelectedImage(index);
//                     setImageActive(true);
//                   }}
//                 /> */}
//                 <LazyLoadImage
//                   key={index}
//                   src={data?.node?.src}
//                   alt={`Product ${index}`}
//                   onClick={() => {
//                     setSelectedImage(index);
//                     setImageActive(true);
//                   }}
//                   effect="blur"
//                   placeholderSrc="placeholder-image.png" // Optional placeholder
//                 />
//               </div>
//             ))}
//           </div>
//           <div className="text-3d" onClick={() => setImageActive(false)}>
//             <BoxIcon />
//             <p>View 3D</p>
//           </div>
//         </div>
//         <h3 className="product-detail-title">{data.title}</h3>
//         <div className="product-data">
//           {/* {data?.productDetail?.options.map((data, index) => (
//             <div key={index} className={`product-${data.name.toLowerCase()}`}>
//               <h3 className="title">{data.name}</h3>
//               <div className={`${data.name.toLowerCase()}-container`}>
//                 {data.name.toLowerCase() === "color" ? (
//                   <div className="product-colors" style={{ display: "flex" }}>
//                     {data.values.map((value, valueIndex) => (
//                       <div
//                         key={valueIndex}
//                         className={`color ${
//                           selectedOptions[data.name.toLowerCase()] === value
//                             ? "selected"
//                             : ""
//                         }`}
//                         style={{ backgroundColor: `${value}` }}
//                         onClick={() => updateOption(data.name, value)}
//                       ></div>
//                     ))}
//                   </div>
//                 ) : (
//                   <div className="container-list">
//                     {data.values.map((value, valueIndex) => (
//                       <button
//                         key={valueIndex}
//                         className={
//                           selectedOptions[data.name.toLowerCase()] === value
//                             ? "selected"
//                             : ""
//                         }
//                         onClick={() => updateOption(data.name, value)}
//                       >
//                         {value}
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>
//           ))} */}
//           <div className="prod-description">
//             {data?.description && 
//             <p
//               dangerouslySetInnerHTML={{ __html: data.description}}
//             />
// }
//           </div>
//         </div>
//         <div className="prod-price">
//           <p>{data?.price}</p>
//           {/* <p>£{selectedVariant ? selectedVariant.price : "0.00"}</p> */}
//         </div>
//         <div className="prod-button-container">
//           <button className="prod-count">
//             <span>
//               <SubtractIcon
//                 style={{ cursor: "pointer" }}
//                 onClick={decrementCounter}
//               />
//             </span>
//             <span className="count">{counterData}</span>
//             <span>
//               <AddIcon
//                 style={{ cursor: "pointer" }}
//                 onClick={incrementCounter}
//               />
//             </span>
//           </button>
//           <button className="add-to-bag" onClick={handleAddToBag}>
//             Add to Bag
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AddtoCart2;












































































































































































 import React, { useEffect, useState, useCallback } from "react";
import { Tooltip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { ReactComponent as SubtractIcon } from "../assets/svg/minus.svg";
import { ReactComponent as CloseIcon } from "../assets/svg/bitcoin-icons_cross-filled.svg";
import { ReactComponent as BoxIcon } from "../assets/svg/mage_box-3d.svg";
import "../style/components/three/ProductDetails2.scss";
import { useNavigate } from "react-router-dom";
import { fetchData } from "../fetcher/fetchData";
import ApiConfig from "../helper/ApiConfig";
import useAudioContainer from "./gabar/util/useAudioContainer";
import useSoundStore from "./gabar/ui/AudioFinal/soundStore";
import playIcon from "../assets/images/audible.png";
import muteIcon from "../assets/images/muted.png";
import ModelViewer from "./ModelViewer";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { logEvent } from "./analytic/Analytic";

const AddtoCart2 = ({ data, closePopup }) => {
  const [counterData, changeCounterData]      = useState(1);
  const [selectedImage, setSelectedImage]     = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [isCartLoaded, setCartLoaded]         = useState(false);
  const [isImageActive, setImageActive]       = useState(false);

  // ─── Data shape helpers ───────────────────────────────────────────────────
  const images          = data?.images || [];
  const options         = data?.options || data?.productDetail?.options || [];
  const variants        = data?.variants || data?.productDetail?.variants?.edges?.map(e => e.node) || [];
  const descriptionHtml = data?.description || data?.productDetail?.descriptionHtml || "";
  // ─────────────────────────────────────────────────────────────────────────

  // ─── Analytics on mount ──────────────────────────────────────────────────
  useEffect(() => {
    if (data?.title && data?.product_uid) {
      logEvent("products_clicked", {
        product_name:  data.title,
        product_id:    data.product_uid,
        product_image: images[0]?.src ?? "",
      });
    }
  }, [data]);

  // ─── FIX 3: Accept currentOptions as parameter so it always reads
  //            fresh values instead of stale closure state ─────────────────
  const findVariant = useCallback((currentOptions) => {
    if (!variants.length || !Object.keys(currentOptions).length) return null;
    return variants.find(variant =>
      variant.selectedOptions.every(
        opt => currentOptions[opt.name] === opt.value
      )
    ) || null;
  }, [variants]);

  // ─── Initialise selected options from first value of each option ──────────
  useEffect(() => {
    if (!options.length) {
      // FIX 2: No options means single-variant product — set variant directly
      // from first variant so the button is never disabled on mount
      setSelectedVariant(variants[0] || null);
      return;
    }
    const initialOptions = options.reduce((acc, option) => {
      acc[option.name] = option.values[0];
      return acc;
    }, {});
    setSelectedOptions(initialOptions);
    // FIX 2+3: Resolve the variant immediately with the fresh options value
    // instead of waiting for a second useEffect cycle
    setSelectedVariant(findVariant(initialOptions));
  }, [data?.productDetail?.options, data?.options]);

  // ─── Update variant when user changes an option ───────────────────────────
  const updateOption = (name, value) => {
    const newOptions = { ...selectedOptions, [name]: value };
    setSelectedOptions(newOptions);
    changeCounterData(1);
    // FIX 3: Pass newOptions directly — no stale closure risk
    setSelectedVariant(findVariant(newOptions));
  };
  // Remove the separate useEffect that called updateSelectedVariant()
  // — it was the source of the stale closure bug
  // ─────────────────────────────────────────────────────────────────────────

  // ─── Cart / audio state ───────────────────────────────────────────────────
  const [cartData, setCartData] = useState({
    checkoutId: "",
    quantity:   counterData,
    variantId:  "",
  });

  const navigate = useNavigate();
  const { brandId, varID, setVarID, setCheckoutURL } = useAudioContainer();
  const { isMuted, setMuted } = useSoundStore();
  const [isMuteVisible,   setMuteVisibity]     = useState(0);
  const [isUnmuteVisible, setUnMuteVisibility] = useState(1);

  useEffect(() => {
    if (isMuted) { setUnMuteVisibility(0); setMuteVisibity(1); }
    else         { setUnMuteVisibility(1); setMuteVisibity(0); }
  }, [isMuted]);

  useEffect(() => {
    setCartData(
      varID !== null
        ? { variantId: "", quantity: counterData, brandId, checkoutId: varID }
        : { variantId: "", quantity: counterData, brandId }
    );
  }, [counterData, varID]);

  // ─── Derived values from selected variant ────────────────────────────────
  const inventoryQty  = selectedVariant?.inventoryQuantity ?? variants[0]?.inventoryQuantity ?? data?.inventory_quantity ?? 0;
  const price         = selectedVariant?.price             ?? variants[0]?.price             ?? data?.price             ?? "0.00";
  const compareAtPrice= selectedVariant?.compareAtPrice    ?? variants[0]?.compareAtPrice    ?? data?.compare_at_price  ?? null;
  // variantGid is already a full GID: "gid://shopify/ProductVariant/..."
  const variantGid    = selectedVariant?.id                ?? data?.variant_id               ?? "";
  // ─────────────────────────────────────────────────────────────────────────

  const incrementCounter = () => { if (counterData < inventoryQty) changeCounterData(c => c + 1); };
  const decrementCounter = () => { if (counterData > 1) changeCounterData(c => c - 1); };

  // ─── FIX 1: Do NOT call closePopup() before the API call completes ────────
  const handleAddToBag = async () => {
    if (!variantGid || counterData <= 0 || inventoryQty === 0) return;

    const temp = { ...cartData, variantId: variantGid };

    setCartLoaded(true);
    const response = await fetchData(
      ApiConfig.addToCart,
      setCartLoaded,
      "post",
      temp,
      {}
    );
    setCartLoaded(false);

    if (response?.status === 401 || response?.status === 500) {
      navigate("/login");
      return;
    }

    if (response?.status === 200) {
      setVarID(response.data.checkout.id);
      setCheckoutURL(response.data.checkout.webUrl);
      logEvent("products_add_to_cart", {
        product_uid_cart: variantGid.split("/").pop(),
        product_value:    counterData,
      });
      // FIX 1: Close AFTER the API succeeds — component is still mounted here
      closePopup();
    }
  };
  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div className="product-detail-container2">
      {/* ── Left panel: image / 3D model ── */}
      <div className="product-image-3dModel">
        {isImageActive ? (
          <div className="product-big-img">
            {images[selectedImage] && (
              <LazyLoadImage
                src={images[selectedImage].src}
                alt={images[selectedImage].altText || "Product"}
                effect="blur"
                placeholderSrc="placeholder-image.png"
              />
            )}
          </div>
        ) : (
          <div className="model-3d">
            <ModelViewer path={data.product_3D_model_url} />
          </div>
        )}

        {/* Close button */}
        <div className="close-icon music_icon">
          <Tooltip title="Close Dialog">
            <CloseIcon
              className="close-dialog-icon"
              onClick={() => closePopup()}
              style={{ cursor: "pointer" }}
            />
          </Tooltip>
        </div>

        {/* Mute / unmute */}
        <div className="music_icon music_button" onClick={() => setMuted(!isMuted)}>
          <img
            className="sound-icon-img hide-selection"
            style={{ fontSize: 30, opacity: isUnmuteVisible, position: "absolute", zIndex: 10 }}
            src={playIcon}
            alt="unmuted"
          />
          <img
            className="sound-icon-img hide-selection"
            style={{ fontSize: 30, opacity: isMuteVisible, position: "absolute", zIndex: 11 }}
            src={muteIcon}
            alt="muted"
          />
        </div>
      </div>

      {/* ── Right panel: product details ── */}
      <div className="product-detail">

        {/* Thumbnail strip + 3D toggle */}
        <div className="img-view-model">
          <div className="product-small-img">
            {images.map((img, index) => (
              <div key={index} className={`img-${index + 1}`}>
                <LazyLoadImage
                  src={img.src}
                  alt={img.altText || `Product ${index}`}
                  onClick={() => { setSelectedImage(index); setImageActive(true); }}
                  effect="blur"
                  placeholderSrc="placeholder-image.png"
                />
              </div>
            ))}
          </div>
          <div className="text-3d" onClick={() => setImageActive(false)}>
            <BoxIcon />
            <p>View 3D</p>
          </div>
        </div>

        <h3 className="product-detail-title">{data.title}</h3>

        <div className="product-data">

          {/* ── Option selectors (Size, Color, etc.) ── */}
          {options.map((option, index) => (
            <div key={index} className={`product-${option.name.toLowerCase()}`}>
              <h3 className="title">{option.name}</h3>
              <div className={`${option.name.toLowerCase()}-container`}>
                {option.name.toLowerCase() === "color" ? (
                  <div className="product-colors" style={{ display: "flex" }}>
                    {option.values.map((value, valueIndex) => {
                      const hasStock = variants.some(v =>
                        v.selectedOptions.some(o => o.name === option.name && o.value === value) &&
                        v.inventoryQuantity > 0
                      );
                      return (
                        <div
                          key={valueIndex}
                          className={`color ${selectedOptions[option.name] === value ? "selected" : ""} ${!hasStock ? "out-of-stock-swatch" : ""}`}
                          style={{ backgroundColor: value }}
                          onClick={() => hasStock && updateOption(option.name, value)}
                          title={!hasStock ? `${value} — out of stock` : value}
                        />
                      );
                    })}
                  </div>
                ) : (
                  <div className="container-list">
                    {option.values.map((value, valueIndex) => {
                      const hasStock = variants.some(v =>
                        v.selectedOptions.some(o => o.name === option.name && o.value === value) &&
                        v.inventoryQuantity > 0
                      );
                      return (
                        <button
                          key={valueIndex}
                          className={`${selectedOptions[option.name] === value ? "selected" : ""} ${!hasStock ? "disabled" : ""}`}
                          onClick={() => hasStock && updateOption(option.name, value)}
                          disabled={!hasStock}
                          title={!hasStock ? "Out of stock" : ""}
                        >
                          {value}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Description */}
          {descriptionHtml && (
            <div className="prod-description">
              <p dangerouslySetInnerHTML={{ __html: descriptionHtml }} />
            </div>
          )}

          {/* Stock indicators */}
          {inventoryQty > 0 && inventoryQty <= 5 && (
            <p className="low-stock">Only {inventoryQty} left in stock!</p>
          )}
          {inventoryQty === 0 && (
            <p className="out-of-stock">Out of stock</p>
          )}
        </div>

        {/* Price */}
        <div className="prod-price">
          {compareAtPrice && <p className="compare-at-price">£{compareAtPrice}</p>}
          <p>£{price}</p>
        </div>

        {/* Counter + Add to Bag */}
        <div className="prod-button-container">
          <button className="prod-count">
            <span><SubtractIcon style={{ cursor: "pointer" }} onClick={decrementCounter} /></span>
            <span className="count">{counterData}</span>
            <span><AddIcon style={{ cursor: "pointer" }} onClick={incrementCounter} /></span>
          </button>
          <button
            className="add-to-bag"
            onClick={handleAddToBag}
            disabled={isCartLoaded || inventoryQty === 0 || !variantGid}
          >
            {isCartLoaded ? "Adding..." : inventoryQty === 0 ? "Out of Stock" : "Add to Bag"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddtoCart2;