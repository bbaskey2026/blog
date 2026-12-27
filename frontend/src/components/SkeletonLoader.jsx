import React from "react";
import "./SkeletonLoader.css";

export const SkeletonBlock = ({ width = "100%", height = "16px", borderRadius = "6px", style = {} }) => (
  <div
    className="skeleton-shimmer"
    style={{ width, height, borderRadius, ...style }}
    aria-hidden="true"
  />
);

export const BlogListSkeleton = () => (
  <div className="skeleton-list-wrapper" aria-busy="true" aria-label="Loading blogs">
    {/* Featured card skeleton */}
    <div className="skeleton-featured-card">
      <SkeletonBlock height="240px" borderRadius="12px" />
      <div className="skeleton-featured-body">
        <div className="skeleton-author-row">
          <SkeletonBlock width="36px" height="36px" borderRadius="50%" />
          <SkeletonBlock width="140px" height="14px" />
        </div>
        <SkeletonBlock width="85%" height="26px" />
        <SkeletonBlock width="100%" height="14px" />
        <SkeletonBlock width="70%" height="14px" />
      </div>
    </div>

    {/* Story cards grid skeleton */}
    <div className="skeleton-stories-grid">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div key={idx} className="skeleton-story-card">
          <SkeletonBlock height="170px" borderRadius="10px" />
          <div className="skeleton-story-body">
            <div className="skeleton-author-row">
              <SkeletonBlock width="28px" height="28px" borderRadius="50%" />
              <SkeletonBlock width="110px" height="12px" />
            </div>
            <SkeletonBlock width="90%" height="20px" />
            <SkeletonBlock width="100%" height="13px" />
            <SkeletonBlock width="65%" height="13px" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const BlogDetailSkeleton = () => (
  <div className="skeleton-detail-wrapper" aria-busy="true" aria-label="Loading blog">
    <SkeletonBlock width="80px" height="32px" borderRadius="6px" style={{ marginBottom: 20 }} />
    <SkeletonBlock width="75%" height="36px" style={{ marginBottom: 16 }} />
    <div className="skeleton-author-row" style={{ marginBottom: 24 }}>
      <SkeletonBlock width="40px" height="40px" borderRadius="50%" />
      <SkeletonBlock width="260px" height="16px" />
    </div>
    <SkeletonBlock width="100%" height="320px" borderRadius="10px" style={{ marginBottom: 24 }} />
    <SkeletonBlock width="100%" height="16px" style={{ marginBottom: 12 }} />
    <SkeletonBlock width="95%" height="16px" style={{ marginBottom: 12 }} />
    <SkeletonBlock width="88%" height="16px" style={{ marginBottom: 24 }} />
    <SkeletonBlock width="100%" height="110px" borderRadius="8px" />
  </div>
);

export const AuthBlogListSkeleton = () => (
  <div className="skeleton-auth-list" aria-busy="true" aria-label="Loading your blogs">
    <SkeletonBlock width="220px" height="20px" style={{ marginBottom: 16 }} />
    {Array.from({ length: 3 }).map((_, idx) => (
      <div key={idx} className="skeleton-auth-card">
        <SkeletonBlock width="65%" height="22px" />
        <SkeletonBlock width="80px" height="14px" />
        <SkeletonBlock width="240px" height="14px" />
        <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
          <SkeletonBlock width="76px" height="34px" borderRadius="6px" />
          <SkeletonBlock width="86px" height="34px" borderRadius="6px" />
        </div>
      </div>
    ))}
  </div>
);
