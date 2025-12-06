import React from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Page1 from "./pages/Home";
import Page2 from "./pages/Page2";
import Page3 from "./pages/Page3";
import Page4 from "./pages/Page4";
import Main from "./component/LayOut";
function App() {
  return (
    <>
      <Routes>
        <Route
          path="/page1"
          element={
            <Main>
              <Page1 />
            </Main>
          }
        />
         <Route
          path="/page2"
          element={
            <Main>
              <Page2 />
            </Main>
          }
        />
         <Route
          path="/page3"
          element={
            <Main>
              <Page3 />
            </Main>
          }
        />
         <Route
          path="/page4"
          element={
            <Main>
              <Page4 />
            </Main>
          }
        />
      </Routes>
    </>
  );
}

export default App;
