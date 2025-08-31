import { useState } from 'react';

export const useLoading = () => {
    const [loading, setLoading] = useState(false);

    const startLoad = () => setLoading(true);
    const stopLoad = () => setLoading(false);

    return {
        loading,
        startLoad,
        stopLoad,
    };
};
