import { useState, useEffect } from "react";
import axios from "axios";

const useAxiosFetch = (dataUrl) => {
    const [data, setData] = useState([]);
    const [fetchError, setFetchError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        let isMounted = true;
        const source = axios.CancelToken.source();

        const fetchData = async (url) => {
            setIsLoading(true);

            try {
                const response = await axios.get(url, {
                    cancelToken: source.token
                });
                // FIXED: Changed !isMounted to isMounted
                if (isMounted) {
                    setData(response.data);
                    setFetchError(null);
                }
            } catch (err) {
                if (isMounted) {
                     setFetchError(err.message);
                     setData([]);
                }
            } finally {
                // Good practice layout format for clarity
                if (isMounted) {
                    setTimeout(() => setIsLoading(false), 2000);
                }
            }
        }

        fetchData(dataUrl);

        const cleanUp = () => {
            isMounted = false;
            source.cancel();
        }

        return cleanUp;

    }, [dataUrl]);

    return { data, fetchError, isLoading };
}

export default useAxiosFetch;
