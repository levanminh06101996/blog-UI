import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AuthorInfo from "../../components/AuthorInfo/AuthorInfo";
import PostList from "../../components/PostList/PostList";
import Button from "../../components/Button/Button";
import Badge from "../../components/Badge/Badge";
import EmptyState from "../../components/EmptyState/EmptyState";
import Loading from "../../components/Loading/Loading";
import FallbackImage from "../../components/FallbackImage/FallbackImage";
import ChatWindow from "../../components/ChatWindow/ChatWindow";
import { useSelector, useDispatch } from "react-redux";
// import { fetchUserInfo } from "../../features/auth/usersSlice";
import { fetchUserPublic } from "../../features/api/usersPublicSlice";

import styles from "./Profile.module.scss";

const Profile = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.usersPublic.user);
  const status = useSelector((state) => state.usersPublic.status);
  const error = useSelector((state) => state.usersPublic.error);
  // const dispatch = useDispatch();
  // const user = useSelector((state) => state.users.user);
  // const status = useSelector((state) => state.users.status);
  // const error = useSelector((state) => state.users.error);

  const { username } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("posts");
  const [currentPage, setCurrentPage] = useState(1);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isChatMinimized, setIsChatMinimized] = useState(false);

  // const currentUser = useSelector((state) => state.users.user);
  // const isOwnProfile = currentUser?.username === username;

  // useEffect(() => {
  //   if (!user && localStorage.getItem("token")) {
  //     dispatch(fetchUserInfo());
  //   }
  // }, [dispatch, user]);

  useEffect(() => {
    // if (status === "idle")
    dispatch(fetchUserPublic(username));
  }, [dispatch, username]);

  if (status === "loading") {
    return (
      <div className="container">
        <h2>Loading...</h2>
      </div>
    );
  }
  if (status === "failed" || !user) {
    return (
      <div className={styles.profile}>
        <div className="container">
          <EmptyState
            title="Profile not found"
            description="The user profile you're looking for doesn't exist or has been removed."
            icon="👤"
          />
          <p>Lỗi khi tải users: {error}</p>
        </div>
      </div>
    );
  }
  console.log("user o day la", user);
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
    });
  };

  const handleMessageClick = () => {
    setIsChatOpen(true);
    setIsChatMinimized(false);
  };

  const handleChatClose = () => {
    setIsChatOpen(false);
    setIsChatMinimized(false);
  };

  const handleChatMinimize = (minimize) => {
    setIsChatMinimized(minimize);
  };

  return (
    <div className={styles.profile}>
      {/* Cover Section */}
      <div className={styles.coverSection}>
        <div className={styles.coverImage}>
          <FallbackImage src={user.avatar} alt="Cover" />
          <div className={styles.coverOverlay}></div>
        </div>

        <div className={styles.profileHeader}>
          <div className="container">
            <div className={styles.headerContent}>
              <div className={styles.avatarSection}>
                <FallbackImage
                  src={user.avatar}
                  alt={user.last_name}
                  className={styles.avatar}
                />
                <div className={styles.basicInfo}>
                  <h1 className={styles.name}>{user.first_name}</h1>
                  <p className={styles.username}>@{user.username}</p>
                  {user.title && <p className={styles.title}>{user.title}</p>}
                </div>
              </div>

              <div className={styles.actions}>
                {user ? (
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => navigate(`/profile/${username}/edit`)}
                  >
                    Edit Profile
                  </Button>
                ) : (
                  <>
                    <Button variant="primary" size="md">
                      Follow
                    </Button>
                    <Button
                      variant="ghost"
                      size="md"
                      onClick={handleMessageClick}
                    >
                      Message
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container">
        <div className={styles.content}>
          {/* Sidebar */}
          <aside className={styles.sidebar}>
            {/* Bio */}
            {user.title && (
              <div className={styles.bioCard}>
                <h3>About</h3>
                <p>{user.title}</p>
              </div>
            )}

            {/* Stats */}
            <div className={styles.statsCard}>
              <h3>Stats</h3>
              <div className={styles.stats}>
                <div className={styles.stat}>
                  <strong>{user.posts_count}</strong>
                  <span>Posts</span>
                </div>
                <div className={styles.stat}>
                  <strong>{user.followers_count}</strong>
                  <span>Followers</span>
                </div>
                <div className={styles.stat}>
                  <strong>{user.following_count}</strong>
                  <span>Following</span>
                </div>
                <div className={styles.stat}>
                  <strong>{user.likes_count}</strong>
                  <span>Likes</span>
                </div>
              </div>
            </div>

            {/* Skills */}
            {user.skills && user.skills.length > 0 && (
              <div className={styles.skillsCard}>
                <h3>Skills</h3>
                <div className={styles.skills}>
                  {user.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" size="sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Badges */}
            {user.badges && user.badges.length > 0 && (
              <div className={styles.badgesCard}>
                <h3>Achievements</h3>
                <div className={styles.badges}>
                  {user.badges.map((badge) => (
                    <div key={badge.name} className={styles.badge}>
                      <span className={styles.badgeIcon}>{badge.icon}</span>
                      <span className={styles.badgeName}>{badge.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Info */}
            <div className={styles.infoCard}>
              <h3>Info</h3>
              <div className={styles.infoItems}>
                {user.address && (
                  <div className={styles.infoItem}>
                    <span className={styles.infoIcon}>📍</span>
                    <span>{user.address}</span>
                  </div>
                )}
                {user.website_url && (
                  <div className={styles.infoItem}>
                    <span className={styles.infoIcon}>🌐</span>
                    <a
                      href={user.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {user.website_url.replace(/^https?:\/\//, "")}
                    </a>
                  </div>
                )}
                <div className={styles.infoItem}>
                  <span className={styles.infoIcon}>📅</span>
                  <span>Joined {formatDate(user.joinedDate)}</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            {/* user.social && Object.keys(user.social).length > 0 */}
            {user && (
              <div className={styles.socialCard}>
                <h3>Connect</h3>
                <div className={styles.socialLinks}>
                  {user.twitter_url && (
                    <a
                      href={user.twitter_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>🐦</span> Twitter
                    </a>
                  )}
                  {user.github_url && (
                    <a
                      href={user.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>🐙</span> GitHub
                    </a>
                  )}
                  {user.linkedin_url && (
                    <a
                      href={user.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>💼</span> LinkedIn
                    </a>
                  )}
                </div>
              </div>
            )}
          </aside>

          {/* Main Content */}
          <main className={styles.main}>
            {/* Tabs */}
            <div className={styles.tabs}>
              <button
                className={`${styles.tab} ${
                  activeTab === "posts" ? styles.active : ""
                }`}
                onClick={() => setActiveTab("posts")}
              >
                Posts ({user.posts_count})
              </button>
              <button
                className={`${styles.tab} ${
                  activeTab === "about" ? styles.active : ""
                }`}
                onClick={() => setActiveTab("about")}
              >
                About
              </button>
            </div>

            {/* Tab Content */}
            <div className={styles.tabContent}>
              {activeTab === "posts" && (
                <div className={styles.postsTab}>
                  <PostList
                    posts={user.post}
                    loading={status === "loading"}
                    currentPage={currentPage}
                    // totalPages={totalPages}
                    onPageChange={handlePageChange}
                    layout="grid"
                  />
                </div>
              )}
              {activeTab === "about" && (
                <div className={styles.aboutTab}>
                  <AuthorInfo
                    author={{
                      // name: user.username,
                      // title: user.title,
                      // bio: user.about,
                      // avatar: user.avatar,
                      // social: user.social,
                      // postsCount: user.posts_count,
                      // followers: user.followers_count,
                      // following: user.following_count,
                      username: user.username,
                      name: `${user.first_name} ${user.last_name}`,
                      title: user.title,
                      about: user.about,
                      avatar: user.avatar,
                      twitter_url: user.twitter_url,
                      github_url: user.github_url,
                      linkedin_url: user.linkedin_url,
                      website_url: user.website_url,
                      posts_count: user.posts_count,
                      followers_count: user.followers_count,
                      following_count: user.following_count,
                    }}
                    showFollowButton={false}
                  />
                </div>
              )}
            </div>
          </main>
        </div>
      </div>

      {/* Chat Window */}
      {!user && (
        <ChatWindow
          user={{
            name: user.last_name,
            avatar: user.avatar,
            username: user.username,
          }}
          isOpen={isChatOpen}
          isMinimized={isChatMinimized}
          onClose={handleChatClose}
          onMinimize={handleChatMinimize}
        />
      )}
    </div>
  );
};

export default Profile;
