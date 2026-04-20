function Result({ weather }){
    return (
        <div>
            
            <div className="grid grid-cols-2 font-serif">
                <div className="border rounded-md p-6 mx-auto py-4 shadow-md px-4 bg-sky-100">
                    <p className="text-2xl font-medium">Feels Like</p>
                    <p className="">{Math.round(weather.main.feels_like)}°C</p>
                </div>

                <div className="border rounded-md p-6 mx-auto py-4 shadow-md bg-sky-100">
                    <p className="text-2xl font-medium">Wind Speed</p>
                    <p className="">{weather.wind.speed} m/s</p>
                </div>
            </div>

           
            <div className="grid grid-cols-3 gap-2 py-4">
                <div className="border rounded-md p-6 mx-auto py-4 shadow-md bg-sky-100">
                    <p className="mx-auto  items-center text-2xl font-serif">Min Temp</p>
                    <p className="mx-auto  items-center text-2xl font-serif">{Math.round(weather.main.temp_min)}°C</p>
                </div>

                <div className="border rounded-md p-6 mx-auto py-4 shadow-md bg-sky-100">
                    <p className="mx-auto flex max-sm  items-center text-2xl font-serif">Max Temp</p>
                    <p className="mx-auto  items-center text-2xl font-serif">{Math.round(weather.main.temp_max)}°C</p>
                </div>

                <div className="border rounded-md p-6 mx-auto py-4 shadow-md bg-sky-100">
                    <p className="mx-auto   items-center text-2xl font-serif">Visibility</p>
                    <p className="mx-auto   items-center text-2xl font-serif">{(weather.visibility / 1000).toFixed(1)} km</p>
                </div>
            </div>
        </div>
    )
}
export default Result;