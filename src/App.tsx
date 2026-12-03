import { RouterProvider , createBrowserRouter } from "react-router-dom";
import "./App.css";
import AuthLayout from "./Layouts/AuthLayout";
import SignIn from "./pages/SignIn/SignIn";
import SignUp from "./pages/SignUp/SignUp";
import MainLayout from "./Layouts/MainLayout";

import Feed from "./pages/feed/Feed";
import Profile from "./pages/Profile/Profile";
import Notifications from "./pages/notifications/Notifications";
import { Toast } from "@heroui/react";
import AuthContext from "./context/AuthContext";
import ProtectedRoute from "./pages/protected/ProtectedRoute"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PostDetails from "./components/Post/PostDetails";
import UserDataContext from "./context/UserData.context";

function App() {
  const queryClient = new QueryClient();

  const router = createBrowserRouter([
    {
      path: "",
      element: <AuthLayout></AuthLayout>,
      children: [
        { path: "signin", element: <SignIn></SignIn> },
        { path: "signup", element: <SignUp></SignUp> },
      ],
    },
    {
      path: "",
      element: <MainLayout></MainLayout>,
      children: [
        {
          index: true,
          element: (
            <ProtectedRoute>
              <Feed></Feed>
            </ProtectedRoute>
          ),
        },
        {
          path: "profile",
          element: (
            <ProtectedRoute>
              {" "}
              <Profile></Profile>
            </ProtectedRoute>
          ),
        },
        {
          path: "notifications",
          element: (
            <ProtectedRoute>
              <Notifications></Notifications>
            </ProtectedRoute>
          ),
        },
        {
          path: `/postdetails/:id`,
          element: (
            <ProtectedRoute>
              <PostDetails></PostDetails>
            </ProtectedRoute>
          ),
        },
      ],
    },
  ]);

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <AuthContext>
        <UserDataContext>
          <Toast.Provider placement="top" />
          <RouterProvider router={router}></RouterProvider>
       </UserDataContext>
        </AuthContext>
      </QueryClientProvider>
    </>
  );
}

export default App;
