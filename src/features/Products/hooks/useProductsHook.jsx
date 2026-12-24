import { useQuery } from "@tanstack/react-query"
import { getAllProductsApi, getProductCategories } from "../api/productApi"

export const useAllProducts = () => {
    let {data, isPending, error} = useQuery({
    queryKey: ["products"],
    queryFn: getAllProductsApi,
    });
    
    console.log("products data", data);

    return {
        data,
        isPending,
        error
    }
}

export const useAllCategories = () => {
    let {data, isPending, error} = useQuery({
    queryKey: ["AllCategories"],
    queryFn: getProductCategories,
    });
    
    console.log("products categories", data);

    return {
        data,
        isPending,
        error
    }
}