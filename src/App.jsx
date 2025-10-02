import { AboutUs } from "./Components/AboutUs";
import { MexiconFood } from "./Components/MexiconFood";
import { ItalianFood } from "./Components/ItalianFood";
import { HeroSection } from "./Components/HeroSection";
import { IndianFood } from "./Components/IndianFood";
import { Navbar } from "./Components/Navbar";
import { KoreanFood } from "./Components/KoreanFood";
import "./index.css";
import { useState } from "react";
import { FoodQuiz } from "./Components/FoodQuiz";


import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { SignUp } from "./Components/SignUp";
import { Login } from "./Components/Login";
import { All } from "./Components/All";

const App = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
        <Navbar searchQuery={searchQuery} onSearch={setSearchQuery} />

          {/* <HeroSection /> */}
          <AboutUs />
        </>
      ),
    },

    {
      path: "/all",
      element: (
        <>
          {/* <Navbar /> */}
          <Navbar searchQuery={searchQuery} onSearch={setSearchQuery} />

          <All searchQuery={searchQuery} />
        </>
      ),
    },

    {
      path: "/indianfood",
      element: (
        <>
          {/* <Navbar /> */}
          <Navbar searchQuery={searchQuery} onSearch={setSearchQuery} />

          <IndianFood searchQuery={searchQuery} />
        </>
      ),
    },
    {
      path: "/mexiconfood",
      element: (
        <>
          {/* <Navbar /> */}
          <Navbar searchQuery={searchQuery} onSearch={setSearchQuery} />

          <MexiconFood searchQuery={searchQuery} />
        </>
      ),
    },
    {
      path: "/italianfood",
      element: (
        <>
          {/* <Navbar /> */}
          <Navbar searchQuery={searchQuery} onSearch={setSearchQuery} />

          <ItalianFood  searchQuery={searchQuery}/>
        </>
      ),
    },
    {
      path: "/koreanfood",
      element: (
        <>
          {/* <Navbar /> */}
          <Navbar searchQuery={searchQuery} onSearch={setSearchQuery} />

          <KoreanFood searchQuery={searchQuery} />
        </>
      ),
    },

     {
      path: "/foodquiz",
      element: (
        <>
          {/* <Navbar /> */}
          <Navbar searchQuery={searchQuery} onSearch={setSearchQuery} />

          <FoodQuiz searchQuery={searchQuery} />
        </>
      ),
    },
    
    {
      path: "/signup",
      element: (
        <>
          <Navbar />
          <SignUp />
        </>
      ),
    },
    {
      path: "/login",
      element: (
        <>
          <Navbar />
          <Login />
        </>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
