import React, { Suspense, useLayoutEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import Experience from "./Experience/Experience";
import { Leva } from "leva";
import Spinner from "../../helper/Spinner";
import { useProgress } from "@react-three/drei";
import useStore from "../gabar/util/3dstore";
import UI from "../gabar/ui/UI";
import Loader from "../gabar/ui/Loading/Loader";
import useAudioContainer from "../gabar/util/useAudioContainer";
import AddtoCart2 from "../AddtoCart2";
import Cart from "../Cart";
import PopupGame from "../game/PopupGame";
import ProductCustomizationBar from "../ProductCustomizationBar";
import { ReactComponent as Reload } from "../../assets/images/reload.svg";

// const Env2 = ({
//   variation = 0,
//   productData,
//   audioFile,
//   cartProductDetails,
//   gameData,
//   variationID = 1,
// }) => {
// const debug = window.location.hash.includes("#debug");
// const { progress, loaded, total } = useProgress();
// const [width, setWidth] = useState(0);
// const [finished, set] = useState(false);
// const { setLoadingDone, uT, isInstructionDone, isEntryAnimationDone } =
//   useStore();
// const [loadingClassName, setLoad] = useState("loading landing-contain");
// const { isCartOpen, isProductCartOpen, productDatas, closeProductCart } =
//   useAudioContainer();

// const handlePopup = () => {
//   closeProductCart();
// };

// useLayoutEffect(() => {
//   setWidth((loaded / total) * 100);
//   if (progress === 100 && loaded === total && !finished) {
//     setTimeout(() => {
//       set(true);
//       setLoad("done-loading");
//       setLoadingDone(true);
//     }, 4000);
//   }
// }, [width, progress, loaded, total, finished]);

//   return (
//     <div className="storeApp" style={{ height: "100%", position: "relative" }}>
//       {/* <div className={loadingClassName} style={{ zIndex: "1000" }}>
//         <div className="main-bar-container">
//           <div
//             style={{
//               height: "100%",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               backgroundColor: "#fff",
//             }}
//           >
//             <Spinner />
//           </div>
//         </div>
//       </div> */}

//       <UI variation={variation} selectedEnv={2} />
//       <Loader />

//       <Suspense
//         fallback={
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//             }}
//           ></div>
//         }
//       >
//         {!debug ? <Leva hidden /> : <Leva />}
//         <Canvas
//           shadows
//           color="grey"
//           camera={{
//             fov: 55,
//             near: 1,
//             far: 200,
//             position: [-8, 4, -7],
//           }}
//         >
//           <Experience
//             debug={debug}
//             variation={variation}
//             productData={productData}
//             cartProductDetails={cartProductDetails}
//             variationID={variationID}
//           />
//         </Canvas>
//       </Suspense>

//       {variation === 3 && (
//         <>
//           {isProductCartOpen && (
//             <>
//               <AddtoCart2 data={productDatas} closePopup={handlePopup} />
//             </>
//           )}
//           {isCartOpen && <Cart />}
//           {gameData !== null && isEntryAnimationDone && gameData.length > 0 && (
//             <PopupGame
//               gameData={gameData}
//               productData={productData}
//               cartProductDetails={cartProductDetails}
//             />
//           )}
//         </>
//       )}

//       {isInstructionDone && (
//         <>
//           {variation === 2 && productData !== null && isEntryAnimationDone && (
//             <ProductCustomizationBar
//               productData={productData}
//               variationID={variationID}
//               selectedEnv={2}
//             />
//           )}
//           {variation !== 3 && (
//             <div
//               className="productCustomizationBar-reload"
//               onClick={() => uT()}
//             >
//               <Reload />
//             </div>
//           )}
//         </>
//       )}
//     </div>
//   );
// };

// export default Env2;

const Env2 = ({
  variation = 0,
  productData,
  audioFile,
  cartProductDetails,
  gameData,
  variationID = 1,
}) => {
  const debug = window.location.hash.includes("#debug");
  const { progress, loaded, total } = useProgress();
  const [width, setWidth] = useState(0);
  const [finished, set] = useState(false);
  const { setLoadingDone, uT, isInstructionDone, isEntryAnimationDone } =
    useStore();
  const [loadingClassName, setLoad] = useState("loading landing-contain");
  const { isCartOpen, isProductCartOpen, productDatas, closeProductCart } =
    useAudioContainer();

  const handlePopup = () => {
    closeProductCart();
  };

  useLayoutEffect(() => {
    setWidth((loaded / total) * 100);
    if (progress === 100 && loaded === total && !finished) {
      setTimeout(() => {
        set(true);
        setLoad("done-loading");
        setLoadingDone(true);
      }, 4000);
    }
  }, [width, progress, loaded, total, finished]);

  return (
    <>
      <div
        className="storeApp"
        style={{ height: "100%", position: "relative" }}
      >
        {/* loader */}
        <Loader />

        {/* UI Screens */}
         <UI variation={variation} selectedEnv={2} />

        <Suspense
          fallback={
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            ></div>
          }
        >
          {!debug ? <Leva hidden /> : <Leva />}
          <Canvas
            shadows
            color="grey"
            camera={{
              fov: 55,
              near: 1,
              far: 200,
              position: [-8, 4, -7],
            }}
          >
            <Experience
              debug={debug}
              variation={variation}
              productData={productData}
              cartProductDetails={cartProductDetails}
              variationID={variationID}
            />
          </Canvas>
        </Suspense>
      </div>
    </>
  );
};

export default Env2;
