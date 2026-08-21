import React, { useState, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import PlayAround from "./pages/PlayAround";
import PlayAround2 from "./pages/PlayAround2";
import "./fonts/inter/Inter-VariableFont.ttf";
import "./App.scss";
import "./pages/Layout.scss";
import Loader from "./components/Loader";
import { Suspense } from "react";

function App() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const bearerToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJicmFuZF9pZCI6MSwiaWF0IjoxNzEwMTUwMDI2LCJleHAiOjE3MTAyMzY0MjZ9.-v-uILg4FBn6eGKtuETPnPjuoIt4JfnmCKGRyByFHHM';
        const response = await fetch(
          `${process.env.REACT_APP_BASE_URL}/backend/api/brand/env`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${bearerToken}`
            },
            body: JSON.stringify({}),
          }
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setProducts(data.data);
      } catch (error) {
        console.error("Error sending data to API:", error.message);
      }
    };

    fetchData();
  }, []);

  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route
              path="play-around"
              element={<PlayAround products={products} />}
            />
            <Route path="*" element={<Home />}></Route>
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
