import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import { createBrowserRouter, RouterProvider ,Route ,} from 'react-router-dom'


//  const router = createBrowserRouter([
//     {path: "/aboutus",
//       element: <><Navbar/><AboutUs/></>
//     },
//     {
//       path: "/indianfood",
//       element: <IndianFood/>
//     },
//     {  path: "/mexiconfood",
//       element: <MexiconFood/>

//     },
//     {
//       path: "/italianfood",
//       element: <ItalianFood/>
//     },
//     {
//       path: "/koreanfood",
//       element: <KoreanFood/>
//     },
//   ])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <RouterProvider router={router}/> */}
  </StrictMode>,
)
