
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Mainlayout from './assets/layouts/Mainlayout';
import Home from './assets/pages/home/Home';
import Users from './assets/pages/users/Users';

  const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children:[
      {
        index:true,
        element: <Home />
        },
        {
            path:"users",
            element:<Users/>
        }

    ]
  },
]);
export default router;