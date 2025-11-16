import {useEffect,useState} from "react"

// we make a custom hook useCurrencyInfo
function useCurrencyInfo(currency){
    // Initializing with data for the selected currency, e.g., 'usd', to prevent errors on first render
    const [data,setData] = useState({}) 
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res)=>res.json())
        .then((res)=>{
            // Defensive check for object existence
            if (res && res[currency]) {
                setData(res[currency])
            }
        })

    },[currency])
    console.log(data);
    return data
}

export default useCurrencyInfo;