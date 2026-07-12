"use client";

import { useMemo, useState } from "react";

import SearchBar from "@/components/explore/SearchBar";
import FilterBar from "@/components/explore/FilterBar";
import DestinationCard from "@/components/explore/DestinationCard";
import Pagination from "@/components/explore/Pagination";

import { destinations } from "@/data/destinations";

const ITEMS_PER_PAGE = 4;

const ExplorePage = (): React.JSX.Element => {
  const [search, setSearch] = useState<string>("");

  const [country, setCountry] = useState<string>("All");

  const [season, setSeason] = useState<string>("All");

  const [sort, setSort] = useState<string>("");

  const [currentPage, setCurrentPage] = useState<number>(1);

  const filteredDestinations = useMemo(() => {
    let data = [...destinations];

    // Search
    if (search.trim()) {
      data = data.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Country Filter
    if (country !== "All") {
      data = data.filter((item) => item.country === country);
    }

    // Season Filter
    if (season !== "All") {
      data = data.filter((item) => item.season === season);
    }

    // Sorting
    if (sort === "price-low") {
      data.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      data.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      data.sort((a, b) => b.rating - a.rating);
    }

    return data;
  }, [search, country, season, sort]);

  const totalPages = Math.ceil(
    filteredDestinations.length / ITEMS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const paginatedData = filteredDestinations.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <main className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-5">
        {/* Heading */}

        <div className="mb-12 text-center">
          <p className="font-semibold uppercase tracking-widest text-teal-600">
            Explore
          </p>

          <h1 className="mt-3 text-5xl font-bold text-gray-900">
            Explore Destinations
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-gray-600">
            Discover breathtaking places around the world. Search,
            filter and find your perfect travel destination.
          </p>
        </div>

        {/* Search */}

        <SearchBar
          value={search}
          onChange={(value) => {
            setSearch(value);
            setCurrentPage(1);
          }}
        />

        {/* Filter */}

        <div className="mt-8">
          <FilterBar
            country={country}
            setCountry={(value) => {
              setCountry(value);
              setCurrentPage(1);
            }}
            season={season}
            setSeason={(value) => {
              setSeason(value);
              setCurrentPage(1);
            }}
            sort={sort}
            setSort={setSort}
          />
        </div>

        {/* Cards */}

        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {paginatedData.length > 0 ? (
            paginatedData.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
              />
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <h2 className="text-3xl font-bold text-gray-800">
                No Destination Found
              </h2>

              <p className="mt-3 text-gray-500">
                Try another search or filter.
              </p>
            </div>
          )}
        </div>

        {/* Pagination */}

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </main>
  );
};

export default ExplorePage;