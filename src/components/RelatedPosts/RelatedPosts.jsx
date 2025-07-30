import PropTypes from "prop-types";
import PostCard from "../PostCard/PostCard";
import EmptyState from "../EmptyState/EmptyState";
import styles from "./RelatedPosts.module.scss";

const RelatedPosts = ({
  posts = [],
  loading = false,
  maxPosts = 3,
  className,
  ...props
}) => {
  const displayPosts = posts.slice(0, maxPosts);

  if (loading) {
    return (
      <section
        className={`${styles.relatedPosts} ${className || ""}`}
        {...props}
      >
        <h2 className={styles.title}>Related Posts</h2>
        <div className={styles.grid}>
          {Array.from({ length: maxPosts }, (_, index) => (
            <PostCard key={index} loading />
          ))}
        </div>
      </section>
    );
  }

  if (displayPosts.length === 0) {
    return (
      <section
        className={`${styles.relatedPosts} ${className || ""}`}
        {...props}
      >
        <h2 className={styles.title}>Related Posts</h2>
        <EmptyState
          icon="📰"
          title="No related posts"
          description="Check back later for more content on this topic."
        />
      </section>
    );
  }

  return (
    <section className={`${styles.relatedPosts} ${className || ""}`} {...props}>
      <h2 className={styles.title}>Related Posts</h2>
      <div className={styles.grid}>
        {displayPosts.map((post) => {
          const topic =
            post.topics && post.topics.length > 0 ? post.topics[0] : null;
          const content = post.content || "";
          const readTime = Math.ceil(content.split(" ").length / 200) || 1;

          return (
            <PostCard
              key={post.id}
              title={post.title}
              excerpt={post.description}
              author={post.user}
              publishedAt={post.createdAt}
              topic={topic?.name}
              slug={post.slug}
              featuredImage={post.cover}
              likes={post.likes_count}
              views={post.views_count}
              readTime={readTime}
              compact
            />
          );
        })}
      </div>
    </section>
  );
};

RelatedPosts.propTypes = {
  posts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      title: PropTypes.string.isRequired,
      excerpt: PropTypes.string,
      featuredImage: PropTypes.string,
      author: PropTypes.shape({
        name: PropTypes.string.isRequired,
        avatar: PropTypes.string,
      }),
      publishedAt: PropTypes.string.isRequired,
      readTime: PropTypes.number,
      topic: PropTypes.string,
    })
  ),
  loading: PropTypes.bool,
  maxPosts: PropTypes.number,
  className: PropTypes.string,
};

export default RelatedPosts;
