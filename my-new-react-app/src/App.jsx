import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import RootLayout from "./layout/RootLayout";
import {
  createHashRouter,
  RouterProvider,
  Route,
  createRoutesFromElements,
} from "react-router-dom";

const router = createHashRouter(
  createRoutesFromElements(
    <Route path='/' element={<RootLayout />}>
      <Route index element={<Home />} />
      <Route path='about' element={<About />} />
      <Route path='contact' element={<Contact />} />
    </Route>
  )
);

const App = () => <RouterProvider router={router} />;

export default App;