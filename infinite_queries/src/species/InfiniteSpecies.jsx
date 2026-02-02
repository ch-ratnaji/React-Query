import InfiniteScroll from "react-infinite-scroller";
import { useInfiniteQuery } from "@tanstack/react-query";

import { Species } from "./Species";

const initialUrl = "/api/species/";
const fetchUrl = async (url) => {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        return response.json();
    } catch (err) {
        console.error("Fetch error (species)", url, err);
        throw err;
    }
};

export function InfiniteSpecies() {
    const {
        data,
        fetchNextPage,
        hasNextPage,
        isLoading,
        isFetching,
        isError,
        error,
    } = useInfiniteQuery({
        queryKey: ["sw-species"],
        queryFn: ({ pageParam = initialUrl }) => fetchUrl(pageParam),
        getNextPageParam: (lastPage) => lastPage.next || undefined,
    });

    return isLoading ? (
        <div className="loading">Loading...</div>
    ) : isError ? (
        <div>Error! {error.toString()}</div>
    ) : (
        <>
            {isFetching && <div className="loading">Loading...</div>}
            <InfiniteScroll
                loadMore={() => {
                    if (!isFetching) fetchNextPage();
                }}
                hasMore={hasNextPage}
                // Note: add `initialLoad={false}` to avoid double-load of page 2.
                // See this Q&A thread for more details:
                //    https://www.udemy.com/course/learn-react-query/learn/#questions/21523180/
                initialLoad={false}
            >
                {data.pages.map((pageData) => {
                    return pageData.results.map((species) => {
                        return (
                            <Species
                                key={species.name}
                                name={species.name}
                                language={species.language}
                                averageLifespan={species.average_lifespan}
                            />
                        );
                    });
                })}
            </InfiniteScroll>
        </>
    );
}