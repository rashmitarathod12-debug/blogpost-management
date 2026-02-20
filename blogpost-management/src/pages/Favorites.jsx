import { MdDeleteSweep,MdOpenInNew} from "react-icons/md";
import { FaRegStar } from "react-icons/fa";
import Navbar from "../Component/Navbar";
import "./Favorites.css";
import { useState ,useEffect} from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Favorites = () => {
    const [posts,setPosts] = useState([]);
    const [favorites,setFavorites] = useState([]);
    const navigate = useNavigate();

    useEffect(() =>{
        const savedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        setFavorites(savedFavorites);
        fetchPosts();
      }, []);

      const fetchPosts = async () => {
        try{
            const response = await fetch('http://localhost:5001/posts');
            const data = await response.json();
            if(Array.isArray(data)){
                setPosts(data);
            }
        }catch(error){
            console.error("error fetching posts:",error);
        }
      };

      const removeFavorites = (postId) =>{
        const currentFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        const newFavorites = currentFavorites.filter(id => id !== postId)

        localStorage.setItem('favorites',JSON.stringify(newFavorites));
        setFavorites(newFavorites);
        toast.info("removed from collection");
      }

      const clearAllFavorites = () => {
        if (window.confirm("Clear all your saved posts?")){
            localStorage.setItem('favorites','[]');
            setFavorites([]);
            toast.info("collection cleared");
        }
      };

      const favoritePosts = posts.filter(post => favorites.includes(post.id));

    return(
        <div className="favorites-page-container">
            <Navbar/>
            <main className="favorites-main">
                <div className="favorites-hero">
                    <div className="hero-shape"></div>
                    <div className="hero-content">
                        <h1>Your Reading List</h1>
                        <p>Enjoy the collection of stories you've curated. </p>
                    </div>
                </div>

                <div className="favorites-content">
                    <div className="favorites-header">
                        <h2>curated collection
                            <span className="count-badge">{favoritePosts.length}</span>
                        </h2>

                        <button className="clear-all-btn" onClick={clearAllFavorites}>
                            <MdDeleteSweep size={20} />Clear List
                        </button>
                    </div>

                    <div className="fav-empty-state">
                        <div className="empty-icon-wrapper">
                        <FaRegStar className="empty-icon"/>
                        </div>
                        <h3>Your list is empty</h3>
                        <p>Discover interesting posts and save them to read later</p>

                        <button className="browse-btn">
                            Explore stories
                        </button>
                    </div>

                    <div className="favorites-grid">
                        <div className="fav-card">
                            <div className="fav-card-image">
                                <img
                                src=""
                                alt="Sample Post"/>
                                <div className="fav-card-overlay">
                                    <button className="read-btn">
                                        <MdOpenInNew size={20} /> Read Article
                                    </button>
                                </div>
                            </div>
                            
                            <div className="fav-card-body">
                                <div className="fav-meta">
                                    <span className="fav-author">Author Name</span>
                                    <span className="fav-date">Recent</span>
                                </div>

                                <h3 className="fav-title">Sample Post title</h3>
                                <p className="fav-excerpt">
                                    This is a sample description of the post used only 
                                </p>

                                <button className="remove-fav-btn">
                                    Remove
                                </button>
                            </div>
                        </div>

                        <div className="fav-card">
                            <div className="fav-card-image">
                                <img
                                src=""
                                alt="Post"/>

                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Favorites;