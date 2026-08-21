import { Canvas } from "@react-three/fiber";
import Experience2 from "./Experience/Experince2";
import { Leva } from "leva";
import Loader from "../gabar/ui/Loading/Loader";
import UI from "../gabar/ui/UI";
import ProductCustomizationBar from "../ProductCustomizationBar";
import { ReactComponent as Reload } from "../../assets/images/reload.svg";
import useStore from "../gabar/util/3dstore";
import useAudioContainer from "../gabar/util/useAudioContainer";
import AddtoCart2 from "../AddtoCart2";
import Cart from "../Cart";
import PopupGame from "../game/PopupGame";
import { Joystick } from "../gabar/controls/Joystick";
import useDeviceDetect from "../gabar/util/useDeviceDetect";
import { Suspense } from "react";
import Spinner from "../../helper/Spinner";

const StoreEnv = ({
  variation = 0,
  productData,
  audioFile,
  cartProductDetails,
  gameData,
  variationID = 1,
}) => {
  const debug = window.location.hash.includes("#debug");
  const isTouchDevice = useDeviceDetect();
  const { uT, isInstructionDone, isEntryAnimationDone } = useStore();
  const { isCartOpen, isProductCartOpen, productDatas, closeProductCart } =
    useAudioContainer();

  const handlePopup = () => {
    closeProductCart();
  };
  return (
    <>
    <Suspense fallback={<div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      height: '100%'
    }}>
      <Spinner/>
    </div>}>
      {!debug ? <Leva hidden /> : <Leva />}
      <div
        className="storeApp"
        style={{ height: "100%", position: "relative" }}
      >
        {/* Loader */}
        <Loader />

        {/* UI */}
        <UI musicUrl={audioFile} variation={variation} selectedEnv={2} />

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
          <Experience2
            debug={debug}
            variation={variation}
            productData={productData}
            cartProductDetails={cartProductDetails}
            variationID={variationID}
          />
        </Canvas>

        {/* Joystick */}
        {isTouchDevice && <div className="dynamic_joystick  shows" />}

        {isInstructionDone && (
          <>
            {variation === 2 &&
              productData !== null &&
              isEntryAnimationDone && (
                <ProductCustomizationBar
                  productData={productData}
                  variationID={variationID}
                  selectedEnv={2}
                />
              )}
            {variation !== 3 && (
              <div
                className="productCustomizationBar-reload"
                onClick={() => uT()}
              >
                <Reload />
              </div>
            )}
          </>
        )}

        {variation === 3 && (
          <>
            {isProductCartOpen && (
              <>

              {console.log(productDatas)}
                <AddtoCart2 data={productDatas} closePopup={handlePopup} />
              </>
            )}
            {isCartOpen && <Cart />}
            {gameData !== null &&
              isEntryAnimationDone &&
              gameData.length > 0 && (
                <PopupGame
                  gameData={gameData}
                  productData={productData}
                  cartProductDetails={cartProductDetails}
                />
              )}
          </>
        )}
      </div>
      </Suspense>
    </>
  );
};

export default StoreEnv;
