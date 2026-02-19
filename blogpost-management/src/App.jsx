import { createBrowserRouter,Navigate,RouterProvider } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AuthGuard from "./Auth/AuthGuard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CreatePost from "./pages/CreatePost";
import PostDetails from "./pages/PostDetails";
import Analytics from "./pages/Analytics";
import Favorites from "../pages/Favorites";

const DefaultRoute = () => {
  const authData = JSON.parse(localStorage.getItem("authData"));
  //console.log(logindata)
  if (authData) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Navigate to="/login" replace />;
};

function App() {
      const router = createBrowserRouter([
    {
      path:"/",
      element: <DefaultRoute/>
    },
    {
      path: "/Login",
      element: (<AuthGuard required ={false}>
        <Login />
        </AuthGuard>
    ),
  },
    {
      path: "/Register",
      element: (<AuthGuard required ={false}>
        <Register />
      </AuthGuard>
      ),
    },
    {
      path:"/Dashboard",
      element:(<AuthGuard required ={true}>
        <Dashboard/>
        </AuthGuard>
      ),
    },
    {
      path: "/create-post",
      element: (
        <AuthGuard required={true}>
          <CreatePost />
        </AuthGuard>
      ),
    },
    {
      path:"/post/:id",
      element:(
        <AuthGuard required ={true}>
          <PostDetails/>
        </AuthGuard>
      ),
    },
    {
      path: "/analytics",
      element: (
        <AuthGuard required={true}>
          <Analytics />
        </AuthGuard>
      ),
    },
    {
      path: "/favorites",
      element: (
         <AuthGuard required={true}>
           <Favorites />
         </AuthGuard>
       ),
     },    
  ]);
  return(
  <>
  <RouterProvider router={router} />
      <ToastContainer
        position="top-right"
        autoClose={1000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        />
      </>
    );
}

export default App;