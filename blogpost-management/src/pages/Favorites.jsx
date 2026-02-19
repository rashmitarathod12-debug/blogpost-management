import { MdDeleteSweep,MdOpenInNew} from "react-icons";
import Navbar from "../Component/Navbar";
import "./pages/Favorites.css";

const Favorites = () => {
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
                    <div className="favorites.header">
                        <h2>curated collection
                            <span className="count-badge">3</span>
                        </h2>

                        <button className="clear-all-btn">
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
                            <div className="fav-crad-image">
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