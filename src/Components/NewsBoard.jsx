import { useEffect, useState } from "react";
import NewsItem from "./NewsItem";

export default function NewsBoard({ category, searchText, theme, country }) {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const API_KEY = import.meta.env.VITE_GNEWS_APIKEY;
  const fetchNews = async (reset = false) => {
    setLoading(true);

    const url = searchText
      ? `https://gnews.io/api/v4/search?q=${searchText}&lang=en&country=${country}&max=10&page=${page}&apikey=${API_KEY}`
      : `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&country=${country}&max=10&page=${page}&apikey=${API_KEY}`;

    const res = await fetch(url);
    const data = await res.json();

    setArticles((prev) =>
      reset ? data.articles : [...prev, ...data.articles],
    );

    setLoading(false);
  };

  useEffect(() => {
    setPage(1);
    fetchNews(true);
  }, [category, searchText, country]);

  useEffect(() => {
    if (page !== 1) fetchNews(false);
  }, [page]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
          document.body.offsetHeight - 200 &&
        !loading
      ) {
        setPage((prev) => prev + 1);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  return (
    <div className="text-center mt-3">
      <h2 className={`mt-3 text-${theme === "light" ? "dark" : "light"}`}>
        Latest <span className="badge bg-danger">News</span>
      </h2>

      {articles?.map((news, index) => (
        <NewsItem
          key={index}
          title={news.title}
          description={news.description}
          src={news.image}
          url={news.url}
        />
      ))}

      {loading && <div className="spinner-border text-danger mt-4"></div>}
    </div>
  );
}
