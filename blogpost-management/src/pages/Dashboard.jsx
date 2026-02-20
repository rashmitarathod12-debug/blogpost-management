import React, { useState, useEffect } from "react";
import Navbar from "../Component/Navbar";
import { FaPlus, FaStar } from "react-icons/fa";
import { MdDelete, MdEdit } from "react-icons/md";
import "./Dashboard.css";

function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [loading,setLoading] = useState([]);
  const [favorites,setFavorites] = useState([]);

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:3000/posts");
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    console.log("called after API", posts);
  }, [posts]);

  useEffect(() =>{
    fetchData();
    const savedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setFavorites(savedFavorites);
  }, []);

  const toggleFavorites = (e,postId) => {
    let newFavorites
    if (favorites.includes(postId)){
      newFavorites = favorites.filter(id => id !== postId);
      toast.info("Removed from favorites");
    }
    else{
      newFavorites=[...favorites,postId];
      toast.suceess("Added to favorites");
    }

    setFavorites(newFavorites);
    localStorage.setItem('favorites',
      JSON.stringify(newFavorites));
  }

  return (
    <div className="dashboard-page">
      <Navbar />

      <main className="dashbord-main">
        <div className="dashboard-welcome">
          <div className="welcome-text">
            <h1>Welcome to your Dashboard</h1>
            <p>
              Manage your posts, track engagement, and connect with your audience.
            </p>
          </div>
        </div>

        <div className="dashboard-stats-overview">
          <div className="dash-card">
            <h3>Total Posts</h3>
            <span className="dash-number">{posts.length}</span>
          </div>

          <div className="dash-card">
            <h3>Your Stories</h3>
            <span className="dash-number">{posts.length}</span>
          </div>

          <div className="dash-card">
            <h3>Community Posts</h3>
            <span className="dash-number">{posts.length}</span>
          </div>
        </div>

        <section className="posts-section">
          <div className="section-header">
            <h2 className="section-title">Recent Feed</h2>
            <button className="create-shortcut-btn">
              <FaPlus /> New Post
            </button>
          </div>

          <div className="posts-grid">
            {posts.map((post) => (
              <div className="post-card" key={post.id}>
                <div className="post-image-container">
                  <img
                    src={post.imageurl}
                    alt={post.title}
                    className="post-card-image"
                  />
                  <button className={"favorities-btn ${favorites.includes(post.id) ? 'active' : '')"} 
                    onClick={(e) => toggleFavorites(e,post.id)}>
                    <FaStar size={22} color="#ffffff"/>
                  </button>

                  <div className="post-actions">
                    <button className="action-btn edit-btn" title="Edit Post">
                      <MdEdit size={22} color="white" />
                    </button>
                    <button
                      className="action-btn delete-btn"
                      title="Delete Post"
                    >
                      <MdDelete size={22} color="white" />
                    </button>
                  </div>
                </div>

                <div className="post-card-content">
                  <div className="post-meta">
                    <span className="post-author">By {post.author}</span>
                    <span className="post-date">
                      {new Date(post.createdAt).toDateString()}
                    </span>
                  </div>

                  <h3 className="post-card-title">{post.title}</h3>

                  <p className="post-card-description">{post.description}</p>

                  <button className="read-more-btn">Read More</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;