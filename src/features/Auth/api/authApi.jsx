import { api } from "../../../config/api";

export const loginUserApi = async (credentials) => {
    try {
        let res = await api.post("/auth/login", credentials);
        console.log("response from login api", res);
        // localStorage.setItem("accessToken", res.data.accessToken);

        return res.data;    // to store in "useAuthHook"
    } catch (error) {
        console.log("error in login api", error);
    }
};
