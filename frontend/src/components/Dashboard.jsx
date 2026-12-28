import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import UserInfo from "./UserInfo";
import AuthBlogList from "./AuthBlogList";
import CreateBlog from "./CreateBlog";
import { useNavigate, useLocation } from "react-router-dom";
import AuthDebug from "./AuthDebug";
import "./Dashboard.css";

// ✅ Lucide React icons
import {
  BarChart3,
  Bookmark,
  Compass,
  FileText,
  Home,
  LogOut,
  Plus,
  UserRound,
  UsersRound,
} from "lucide-react";

const Dashboard = () => {
  const { user, logout, token, loading: authLoading } = useContext(AuthContext);
  const [activeSection, setActiveSection] = useState("userInfo");
  const [selectedBlogId, setSelectedBlogId] = useState(null); // Blog to edit
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  // Update active section based on route
  useEffect(() => {
    if (location.pathname.endsWith("/my-blogs")) {
      setActiveSection("blogs");
    }
  }, [location.pathname]);

  // Authentication check
  useEffect(() => {
    if (authLoading) return;
    const checkAuth = setTimeout(() => {
      if (!user || !token) {
        navigate("/login", { state: { from: "/dashboard" }, replace: true });
      } else {
        setLoading(false);
      }
    }, 100);
    return () => clearTimeout(checkAuth);
  }, [user, token, authLoading, navigate]);

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  const handleCreateBlog = () => {
    setSelectedBlogId(null);
    setActiveSection("editor");
  };

  const handleEditBlog = (blogId) => {
    setSelectedBlogId(blogId);
    setActiveSection("editor");
  };

  const goToMyBlogs = () => {
    navigate("/dashboard/my-blogs");
    setActiveSection("blogs");
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (!user || !token) return null;

  return (
    <div className="dashboard-container">
      {process.env.NODE_ENV === "development" && <AuthDebug />}

      {/* Sidebar */}
      <aside className="dashboard-sidebar" aria-label="Dashboard sidebar">
        <nav className="sidebar-nav" aria-label="Dashboard navigation">
          <button className="nav-btn" onClick={() => navigate("/")}>
            <Home className="btn-icon" size={22} /> Home
          </button>
          <button className="nav-btn" onClick={() => navigate("/blogs")}>
            <Compass className="btn-icon" size={22} /> Explore
          </button>
          <button
            className={`nav-btn ${activeSection === "blogs" ? "active" : ""}`}
            onClick={goToMyBlogs}
          >
            <Bookmark className="btn-icon" size={22} /> Library
          </button>
          <button
            className={`nav-btn ${activeSection === "userInfo" ? "active" : ""}`}
            onClick={() => setActiveSection("userInfo")}
          >
            <UserRound className="btn-icon" size={22} /> Profile
          </button>
          <button
            className={`nav-btn ${activeSection === "editor" ? "active" : ""}`}
            onClick={handleCreateBlog}
          >
            <FileText className="btn-icon" size={22} /> Stories
          </button>
          <button
            className={`nav-btn ${activeSection === "stats" ? "active" : ""}`}
            onClick={() => setActiveSection("stats")}
          >
            <BarChart3 className="btn-icon" size={22} /> Stats
          </button>
        </nav>

        <section className="sidebar-following" aria-label="Following">
          <h2 className="following-title">
            <UsersRound size={22} /> Following
          </h2>
          <div className="following-suggestion">
            <Plus size={22} aria-hidden="true" />
            <div>
              <p>Find writers and publications to follow.</p>
              <button
                className="suggestions-link"
                onClick={() => navigate("/blogs")}
              >
                See suggestions
              </button>
            </div>
          </div>
        </section>

        <div className="sidebar-bottom">
          <button className="nav-btn logout-btn" onClick={handleLogout}>
            <LogOut className="btn-icon" size={22} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="dashboard-main">
        <div className="main-header">
          <h1 className="section-title">
            {activeSection === "userInfo"
              ? "Profile Information"
              : activeSection === "blogs"
              ? "My Stories"
              : activeSection === "stats"
              ? "Stats"
              : selectedBlogId
              ? "Edit Story"
              : "Write a Story"}
          </h1>
          <p className="section-description">
            {activeSection === "userInfo"
              ? "Manage your account information and preferences"
              : activeSection === "blogs"
              ? "View and manage your stories"
              : activeSection === "stats"
              ? "View reads across your stories"
              : "Write and publish a new story"}
          </p>
        </div>

        <div className="main-content">
          {activeSection === "userInfo" && <UserInfo />}
          {activeSection === "blogs" && (
            <AuthBlogList onEditBlog={handleEditBlog} />
          )}
          {activeSection === "stats" && (
            <AuthBlogList onEditBlog={handleEditBlog} />
          )}
          {activeSection === "editor" && <CreateBlog blogId={selectedBlogId} />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 