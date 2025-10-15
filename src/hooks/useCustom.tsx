import { useEffect, useState } from "react"

const useCustom = () => {
    const[value, setValue] = useState<number>(
        5
    );
    useEffect(() => {
        setValue(value+1);
    },[]);
    return value;
};

export default useCustom;