type FilterBarProps = {
    country: string;
    setCountry: (value: string) => void;

    season: string;
    setSeason: (value: string) => void;

    sort: string;
    setSort: (value: string) => void;
};

const FilterBar = ({
    country,
    setCountry,
    season,
    setSeason,
    sort,
    setSort,
}: FilterBarProps): React.JSX.Element => {
    return (
        <div className="grid gap-5 md:grid-cols-3">
            {/* Country */}

            <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 text-gray-800 shadow-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
            >
                <option value="All">All Countries</option>

                <option>Bangladesh</option>

                <option>Indonesia</option>

                <option>France</option>

                <option>Japan</option>

                <option>Switzerland</option>

                <option>Maldives</option>
            </select>

            {/* Season */}

            <select
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 text-gray-800 shadow-sm"
            >
                <option value="All">All Seasons</option>
                <option value="Summer">Summer</option>
                <option value="Winter">Winter</option>
                <option value="Spring">Spring</option>
                <option value="Autumn">Autumn</option>
            </select>

            {/* Sort */}

            <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 text-gray-800 shadow-sm"
            >
                <option value="">Sort By</option>
                <option value="price-low">Price: Low → High</option>
                <option value="price-high">Price: High → Low</option>
                <option value="rating">Highest Rating</option>
            </select>
        </div>
    );
};

export default FilterBar;