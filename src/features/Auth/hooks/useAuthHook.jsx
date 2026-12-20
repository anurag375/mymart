import { useNavigate } from 'react-router'
import { useForm } from 'react-hook-form';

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
