// import { api } from "../../../config/api";

// export const loginUserApi = async (credentials) => {
//     try {
//         let res = await api.post("/auth/login", credentials);
//         console.log("response from login api", res);
        
//         localStorage.setItem("accessToken", res.data.accessToken);

//         return res.data;    // to store in "useAuthHook"
//     } catch (error) {
//         console.log("error in login api", error);
//     }
// };

// export const hydrateUserApi = async () => {
//     let token = localStorage.getItem("accessToken");

//     try {
//         let res = await api.get("/auth/me", {
//             headers: {
//                 Authorization: `Bearer ${token}`, // Pass JWT via Authorization header
//             },
//         });
//         console.log("response from hydration api", res);

//         return res.data;    // to store in "AppRoutes"
//     } catch (error) {
//         console.log("error in hydrate api", error);
        
//     }
// };
