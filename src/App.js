import Use from './components/Use';
import './App.css';
import Navbar from './components/navbar'
import About from './components/about';
import Buttons from './components/buttons'
import { createBrowserRouter,RouterProvider } from 'react-router-dom';
const router = createBrowserRouter([
  {
    path:"/about",
    element:<><Navbar/><About/></>
  },
  {
    path:"/",
    element:<><Navbar/><Buttons/></>
  },
  {
    path:"/:id",
    element:<><Navbar/><Use/></>
  }
])
function App() {
  return <RouterProvider router={router}/>;
}

export default App;
