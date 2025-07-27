import { useEffect } from "react";
import TopicList from "../../components/TopicList/TopicList";
import Loading from "../../components/Loading/Loading";
import styles from "./TopicsListing.module.scss";
import { useSelector, useDispatch } from "react-redux";
import { fetchTopics } from "../../features/api/topicsSlice";
const TopicsListing = () => {
  const dispatch = useDispatch();
  const topics = useSelector((state) => state.topics.items);
  const status = useSelector((state) => state.topics.status);
  const error = useSelector((state) => state.topics.error);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTopics());
    }
  }, [status, dispatch]);
  console.log("topics cua toi", topics);

  if (status === "loading") {
    return (
      <div className={styles.topicsListing}>
        <div className="container">
          <Loading size="md" text="Loading topics..." />
        </div>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className={styles.topicsListing}>
        <div className="container">
          <p>Lỗi khi tải topics: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.topicsListing}>
      <div className="container">
        {/* Header */}
        <header className={styles.header}>
          <h1 className={styles.title}>All Topics</h1>
          <p className={styles.description}>
            Explore all available topics and find content that interests you.
          </p>
        </header>

        {/* Topics Grid */}
        <section className={styles.content}>
          <TopicList topics={topics} loading={false} />
        </section>
      </div>
    </div>
  );
};

export default TopicsListing;
