import { useQuery } from "@tanstack/react-query"
import { getAllProductsApi, getProductCategories } from "../api/productApi"
import { useEffect, useState } from "react";

export const useAllProducts = () => {
    const [search, setSearch] = useState(null);
    const [debounceSearch, setDebounceSearch] = useState(null);

    useEffect(() => {   // Debouncing..
        let timeout = setTimeout(() => {
            setDebounceSearch(search);
        }, 1000);
        return () => clearTimeout(timeout); // DON'T call directly
    }, [search]);

    let {data, isPending, error} = useQuery({
    queryKey: ["products", debounceSearch],
    queryFn: () => getAllProductsApi(search),    // earlier getAllProductsApi,
    });
    
    // console.log("products data", data);
    // console.log("search ->", search);
    
    return {
        data,
        isPending,
        error,
        search,
        setSearch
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
