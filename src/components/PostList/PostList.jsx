import PropTypes from "prop-types";
import PostCard from "../PostCard/PostCard";
import Pagination from "../Pagination/Pagination";
import EmptyState from "../EmptyState/EmptyState";
import Loading from "../Loading/Loading";
import styles from "./PostList.module.scss";
// import { fetchPost } from "../../features/api/postsPublicSlice";
// import { useSelector, useDispatch } from "react-redux";
// import { useEffect } from "react";
// import { useParams } from "react-router-dom";
const PostList = ({
  posts = [],
  loading = false,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  showPagination = true,
  layout = "grid",
  className,
  topic,
  ...props
}) => {
  // const dispatch = useDispatch();
  // const postPublic = useSelector((state) => state.postsPublic.item);
  // const status = useSelector((state) => state.postsPublic.status);
  // const { slug } = useParams();
  // useEffect(() => {
  //   if (status === "idle") {
  //     dispatch(fetchPost(slug));
  //   }
  //   console.log("post public cua toi dau roi", postPublic);
  // }, [dispatch, status, slug]);
  // if (status === "loading") {
  //   return (
  //     <div className={`${styles.postList} ${className || ""}`} {...props}>
  //       <Loading size="md" text="Loading posts..." />
  //     </div>
  //   );
  // }
  if (!posts.length) {
    return (
      <div className={`${styles.postList} ${className || ""}`} {...props}>
        <EmptyState
          title="No posts found"
          description="There are no posts available for this topic."
          icon="📝"
        />
      </div>
    );
  }

  return (
    <div className={`${styles.postList} ${className || ""}`} {...props}>
      <div className={`${styles.postsContainer} ${styles[layout]}`}>
        {posts.map((post) => {
          const content = post.content || "";
          const readTime = Math.ceil(content.split(" ").length / 200) || 1;
          return (
            <div key={post.id || post.slug} className={styles.postItem}>
              <PostCard
                title={post.title}
                excerpt={post.meta_description}
                author={post.user}
                publishedAt={post.updatedAt}
                readTime={readTime}
                topic={post.topics?.[0].name}
                slug={post.slug}
                featuredImage={post.thumbnail}
              />
            </div>
          );
        })}
      </div>

      {showPagination && totalPages > 1 && (
        <div className={styles.paginationContainer}>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
};

PostList.propTypes = {
  posts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      title: PropTypes.string.isRequired,
      excerpt: PropTypes.string,
      author: PropTypes.shape({
        name: PropTypes.string.isRequired,
        avatar: PropTypes.string,
      }).isRequired,
      publishedAt: PropTypes.string.isRequired,
      readTime: PropTypes.number,
      topic: PropTypes.string,
      slug: PropTypes.string.isRequired,
      featuredImage: PropTypes.string,
    })
  ),
  loading: PropTypes.bool,
  currentPage: PropTypes.number,
  totalPages: PropTypes.number,
  onPageChange: PropTypes.func,
  showPagination: PropTypes.bool,
  layout: PropTypes.oneOf(["grid", "list"]),
  className: PropTypes.string,
};

export default PostList;
