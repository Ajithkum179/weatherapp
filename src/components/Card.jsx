function Card({ weather }){

    function getWeatherIcon(){
        return 
    }

    return (
        <div className="grid group-odd:">
            <h2 className="border rounded-md p-6 mx-auto py-2  bg-lime-500 ">
                {weather.name}, {weather.sys.country}
            </h2>
            <div className="border rounded-md bg-red-400 p-6  mx-auto py-4 shadow-md">
                <img
                    src={getWeatherIcon(weather.weather[0].icon)}
                    alt={weather.weather[0].description}
            
                    
                />
                 <p className=" text-2xl border-spacing-2 py-4">
                {Math.round(weather.main.temp)}°C
            </p>
            <p className="border rounded-md p-2 mx-auto ">
                {weather.weather[0].description}
            </p>
            </div>
           
        </div>
    )
}
export default Card;