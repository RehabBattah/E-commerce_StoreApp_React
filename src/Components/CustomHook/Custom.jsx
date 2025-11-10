import { useEffect, useState } from "react";

function useCounter(intial){
    const [counter, setcounter] = useState(intial);
    const increment = () => setcounter(counter + 1);
    const decrement = () => setcounter(counter - 1);
    const reset = () => setcounter(0);

    return {
        counter,
        increment,
        decrement,
        reset
    }

}


function useApiHook(APIURL){
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await fetch(APIURL);
          if (!response.ok) throw new Error("Failed to fetch data");
          const data = await response.json();
          setProducts(data);
        } catch (error) {
          setError(error.message);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, []);
  
  
    return {
      products,
      loading,
      error
    }
  }
export  {useCounter ,useApiHook}