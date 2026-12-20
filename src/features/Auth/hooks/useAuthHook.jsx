import { useNavigate } from 'react-router'
import { useForm } from 'react-hook-form';
import { loginUserApi } from '../api/authApi';

export const useAuth = () => {
    let navigate = useNavigate();

    // =========== RHF:
    let {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const registerForm = (data) => {
        console.log("register", data);

    };

    const loginForm = async (data) => {
        console.log("login", data);

        // api call:
        try {
            let response = await loginUserApi(data);
            console.log(response);
            
        } catch(error) {
            console.log("error", error);
        }
    }

    // ===========
    return {
        navigate,
        register,
        handleSubmit,
        reset,
        errors,
        registerForm,
        loginForm,
    }
}
