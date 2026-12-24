import { useQuery } from "@tanstack/react-query"
import { getAllProductsApi } from "../api/productApi"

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
