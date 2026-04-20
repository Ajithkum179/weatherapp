function Search({ city, setCity, onSearch }){

    function handleKeyPress(e){
        if(e.key === "Enter"){
            onSearch()
        }
    }

    return (
        <section className="p-2 flex flex-col">
            <div className="mx-auto items-center border-purple-200 space-x-2">
                <input
                    type="text"
                    placeholder="Search your location"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onKeyDown={handleKeyPress}
                    className="bg-gray p-2 bg-black-200  border rounded-md"
                />
                <button
                    onClick={onSearch}
                    className="p-2 bg-[#89b81d] font-bold border rounded-md "
                >
                    Search
                </button>
                
            </div>
        </section>
    )
}
export default Search;