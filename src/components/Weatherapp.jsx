import { useState } from "react";
import axios from "axios";
import Search from "./Search";
import Card from "./Card";
import Result from "./Result";

function Weatherapp(){
    const [city, setCity] = useState("")
    const [weather, setWeather] = useState(null)
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const API_KEY = "31ccca5a770ef2f4290b17c859b9bc12"

    function handleSearch(){
        if(city.trim() === ""){
            setError("Please enter a city name")
            setWeather(null)
            return
        }

        setLoading(true)
        setError("")
        setWeather(null)

        const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

        axios.get(API_URL)
            .then((response) => {
                setWeather(response.data)
                setError("")
                setLoading(false)
            })
            .catch((err) => {
                if(err.response && err.response.status === 404){
                    setError("City not found. Please enter a valid city name.")
                } else {
                    setError("Something went wrong. Please try again later.")
                }
                setWeather(null)
                setLoading(false)
            })
    }

    return (
        <div className="mx-auto items-center">

            {/* Header */}
            <header className="">
                <h1 className="text-center p-4 font-bold text-4xl">
                     Weather Report
                </h1> 
                <p className="text-2xl"></p>
            </header>

           
            <Search city={city} setCity={setCity} onSearch={handleSearch} />

           
            {loading && (
                <div className="text-center text-2xl">
                     Fetching weather 
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="mx-auto  items-center text-2xl font-serif">
                    ⚠️ {error}
                </div>
            )}

           
            {weather && (
                <main className="border rounded-md p-6 mx-auto py-4 shadow-md bg-transparent bg-slate-200">
                    <Card weather={weather} />
                    <Result weather={weather} />
                </main>
            )}

            {!weather && !loading && !error && (
                <div class Name="mx-auto item-center">
                    <p className="text-2xl font-serif mx-auto items-center ">Enter a city name to get the weather report</p>
                </div>
            )}

        </div>
    )
}
export default Weatherapp;