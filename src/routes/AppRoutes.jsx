import { createBrowserRouter, RouterProvider } from 'react-router'
import AuthLayout from '../app/layout/AuthLayout'
import LoginPage from '../features/Auth/ui/pages/LoginPage'
import RegisterPage from '../features/Auth/ui/pages/RegisterPage'
import MainProtected from './protected/MainProtected'
import MainLayout from '../app/layout/MainLayout'
import HomePage from '../shared/ui/pages/HomePage'
import AboutPage from '../shared/ui/pages/AboutPage'
import ProductPage from '../features/Products/ui/pages/ProductPage'
import CartPage from '../features/Cart/ui/pages/CartPage'
import OrderPage from '../features/Orders/ui/pages/OrderPage'
import PublicProtected from './protected/PublicProtected'
import { useDispatch } from "react-redux";
import { useEffect } from 'react'
// import { hydrateUserApi } from '../features/Auth/api/authApi'
// import { addUser } from '../features/Auth/state/authSlice'
import { hydrateUserAction } from '../features/Auth/state/authAction'

const AppRoutes = () => {

    let dispatch = useDispatch();

    // useEffect(() => {
    //     (async () => {
    //         try {
    //             let response = await hydrateUserApi();
    //             console.log("hydration done: ", response);

    //             dispatch(addUser(response));
    //         } catch (error) {
    //             console.log("error in hydration..", error);
    //         }
    //     })();
    // }, []);

    useEffect(() => {
        (() => {
            try {
               dispatch(hydrateUserAction());
            } catch (error) {
                console.log("error in hydration..", error);
            }
        })();
    }, []);

    let router = createBrowserRouter([
        {
            path: "/",
            element: <PublicProtected />,
            children: [
                {
                    path: "",
                    element: <AuthLayout />,
                    children: [
                        {
                            path: "",
                            element: <LoginPage />,
                        },
                        {
                            path: "register",
                            element: <RegisterPage />,
                        }
                    ]
                }
            ]
        },
        {
            path: "/main",
            element: <MainProtected />,
            children: [
                {
                    path: "",
                    element: <MainLayout />,
                    children: [
                        {
                            path: "",
                            element: <HomePage />,
                        },
                        {
                            path: "about",
                            element: <AboutPage />,
                        },
                        {
                            path: "product",
                            element: <ProductPage />,
                        },
                        {
                            path: "cart",
                            element: <CartPage />,
                        },
                        {
                            path: "orders",
                            element: <OrderPage />,
                        }
                    ]
                }
            ]

        },

    ]);

    return <RouterProvider router={router} />
};

export default AppRoutes
