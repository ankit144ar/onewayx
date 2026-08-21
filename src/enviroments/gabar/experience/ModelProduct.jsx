import { useGLTF } from "@react-three/drei";
import { RigidBody } from "@react-three/rapier";
import React, { useRef, useState, useEffect } from "react";
import useModelStore from "../util/modelStore";
import { useNavigate } from "react-router-dom";
import { useFrame } from "@react-three/fiber";
import useAuthStore from "../../../store/authStore";
import { fetchData } from "../../../fetcher/fetchData";
import ApiConfig from "../../../helper/ApiConfig";
import useAudioContainer from "../util/useAudioContainer";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";

const ModelProduct = ({
  url,
  scale,
  name,
  hasToken,
  productData,
  cartData,
  
}) => {
  const { scene } = useGLTF(url);
  const clonedScene = clone(scene);
  const group = useRef();
  const [isHovered, setIsHovered] = useState(false);
  const { setLoading, token } = useAuthStore();
  const navigate = useNavigate();
  const { openProductCartWithAudio, setBrandId } = useAudioContainer();
  const position = useModelStore((state) => state.models[name]);
 

  useEffect(() => {
    if (hasToken) {
      const getEnvDetails = async () => {
        setLoading(false);
        const response = await fetchData(
          `${ApiConfig.env}`,
          setLoading,
          "post",
          {},
          { authorization: `Bearer ${token}` }
        );
        if (response?.statusCode === 401 || response?.statusCode === 500) {
          navigate("/login");
        } else if (response?.data?.statusCode === 200) {
          if (response.data.data.env_product_mappings.length) {
            response.data.data.env_product_mappings.forEach((model) => {
              if (model.product_uid === name) {
                useModelStore.setState((state) => ({
                  models: {
                    ...state.models,
                    [model.product_uid]: [
                      model.x_coordinate,
                      model.y_coordinate,
                      model.z_coordinate,
                    ],
                  },
                }));
              }
            });
          }
        }
        setLoading(true);
      };
      getEnvDetails();
    } else {
      const getEnvDetails = async () => {
        setLoading(false);
        const url = window.location.href;
        const values = extractParams(url);

        const parts = url.split("/");
        const data = parts[parts.length - 1];
        const response = await fetchData(
          ApiConfig.brandFileMapping,
          setLoading,
          "post",
          {
            brand_param: values.brand,
            variant_id: values.variantId,
          },
          {}
        );
        if (response?.status === 200) {
          console.log(response?.data?.data?.brand_id);
          
          setBrandId(response?.data?.data?.brand_id || "");
          if (response.data.data.product_result.length) {
            response.data.data.product_result.forEach((model) => {
              if (model.product_uid === name) {
                useModelStore.setState((state) => ({
                  models: {
                    ...state.models,
                    [model.product_uid]: [
                      model.x_coordinate,
                      model.y_coordinate,
                      model.z_coordinate,
                    ],
                  },
                }));
              }
            });
          }

        }

        setLoading(true);
      };
      getEnvDetails();
    }
  }, []);

  function extractParams(url) {
    const [baseUrl, queryString] = url.split("?");
    const pathSegments = baseUrl.split("/");
    const brand = pathSegments[5];
    const queryParams = new URLSearchParams(queryString);
    const variantId = queryParams.get("variant_id");
    return { brand, variantId };
  }

  const handlePointerOver = () => {
    document.body.style.cursor = "pointer";
    setIsHovered(true);
  };

  const handlePointerOut = () => {
    document.body.style.cursor = "default";
    setIsHovered(false);
  };

  const handleCard = () => {
    if (cartData === "") {
      openProductCartWithAudio(productData.audio_url, productData);
    } else {
      openProductCartWithAudio(productData.audio_url, cartData);
    }
  };

  useFrame(() => {
    if (group.current) {
      if (position !== undefined) {
        group.current.position.set(position[0], position[1], position[2]);
        if (!isHovered) {
          group.current.rotation.y += 0.01;
        }
      } else {
        group.current.position.set(1000, 1000, 1000);
      }
    }
  });

  return (
    <group
      ref={group}
      dispose={null}
      scale={scale}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleCard}
    >
      <RigidBody type="fixed">
        <primitive object={clonedScene} />
      </RigidBody>
    </group>
  );
};

export default ModelProduct;
