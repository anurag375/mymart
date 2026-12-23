import { useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
// import { loginUserApi } from '../api/authApi';
import { useDispatch } from 'react-redux';
import { toast } from "react-toastify";
import { addUser } from '../../Auth/state/authSlice';
import { loginUserAction } from '../state/authAction';

export const useAuth = () => {
    let navigate = useNavigate();
    let dispatch = useDispatch();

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
            // let response = await loginUserApi(data);
            // console.log("done: ", response);
            // dispatch(addUser(response));
            // toast.success("user logged in..");
            
            dispatch(loginUserAction(data));
            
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
