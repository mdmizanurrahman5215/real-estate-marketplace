
import { useMemo, useState } from "react";

import NewsEventsHero from "../components/news-events/NewsEventsHero";
import FeaturedNews from "../components/news-events/FeaturedNews";
import NewsCategoryFilter from "../components/news-events/NewsCategoryFilter";
import NewsGrid from "../components/news-events/NewsGrid";
import UpcomingEvents from "../components/news-events/UpcomingEvents";
import PastEvents from "../components/news-events/PastEvents";
import MediaCoverage from "../components/news-events/MediaCoverage";


import {
  newsEventsData,
  upcomingEventsData,
  pastEventsData,
  mediaCoverageData,
  newsCategories,
} from "../data/newsEventsData";
import NewsNewsletter from "../components/news-events/NewsNewsletter";

const NewsEvents = () => {
  const [activeCategory, setActiveCategory] = useState("All News");

  const latestNews = useMemo(() => {
    return newsEventsData
      .filter((item) => !item?.featured)
      .filter(
        (item) =>
          activeCategory === "All News" ||
          item?.category === activeCategory
      );
  }, [activeCategory]);

  return (
    <>
      <NewsEventsHero />

      <FeaturedNews news={newsEventsData} />

      <section id="latest-news" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10">
            <span className="text-sm font-bold uppercase tracking-[3px] text-amber-600">
              Stay Informed
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Latest News & Updates
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
              Explore the latest announcements, project updates
              and stories from Asmi Garden City.
            </p>
          </div>

          <div className="mb-9">
            <NewsCategoryFilter
              categories={newsCategories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>

          <NewsGrid news={latestNews} />
        </div>
      </section>

      <UpcomingEvents events={upcomingEventsData} />

      <PastEvents events={pastEventsData} />

      <MediaCoverage coverage={mediaCoverageData} />

      <NewsNewsletter />
    </>
  );
};

export default NewsEvents;
