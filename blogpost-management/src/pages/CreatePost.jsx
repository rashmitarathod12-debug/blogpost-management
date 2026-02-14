import React, { useEffect, useState, useRef } from "react";
import {
  FaHeading,
  FaUser,
  FaLink,
  FaCloudUploadAlt,
  FaTimes,
  FaPaperPlane,
} from "react-icons/fa";
import Navbar from "../Component/Navbar";
import "./CreatePost.css";

const CreatePost = ({ id }) => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    description: "",
    imageType: "https://yandex.com/images/search?text=Tropical%20island&nl=1&source=morda",
    imageUrl: "",
  });

  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  /* ==============================
     HANDLE INPUT CHANGE
  ============================== */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "imageUrl") {
      setImagePreview(value);
    }
  };

  /* ==============================
     HANDLE IMAGE TYPE CHANGE
  ============================== */
  const handleFileTypeChange = (type) => {
    setFormData((prev) => ({ ...prev, imageType: type }));
    setImagePreview(null);
  };

  /* ==============================
     FETCH POST IF EDIT MODE
  ============================== */
  useEffect(() => {
    if (!id) return;

    const fetchPostEdit = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/fetch/${id}`
        );
        if (!response.ok) throw new Error("Failed to fetch");

        const post = await response.json();

        setFormData({
          title: post.title,
          author: post.author,
          description: post.description,
          imageType: "url",
          imageUrl: post.imageUrl || "",
        });

        setImagePreview(post.imageUrl);
      } catch (error) {
        console.error("Error fetching post:", error);
      }
    };

    fetchPostEdit();
  }, [id]);

  /* ==============================
     HANDLE FILE CHANGE
  ============================== */
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current.click();
  };

  const removeImage = () => {
    setImagePreview(null);
    setFormData((prev) => ({ ...prev, imageUrl: "" }));
  };

  /* ==============================
     HANDLE SUBMIT
  ============================== */
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
  };

  return (
    <div className="create-post-page">
      <Navbar />

      <div className="create-post-container">
        <header className="form-header">
          <h1>Create New Post</h1>
          <p>Share your thoughts and stories with the world</p>
        </header>

        <div className="post-form-card">
          <form onSubmit={handleSubmit}>
            {/* TITLE */}
            <div className="form-group">
              <label>Post Title</label>
              <div className="input-wrapper">
                <FaHeading className="input-form" />
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter a catchy title..."
                />
              </div>
            </div>

            {/* AUTHOR */}
            <div className="form-group">
              <label>Author Name</label>
              <div className="input-wrapper">
                <FaUser className="input-form" />
                <input
                  type="text"
                  name="author"
                  className="form-control"
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="Your name"
                />
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                className="form-control"
                value={formData.description}
                onChange={handleChange}
                placeholder="What's on your mind?"
              />
            </div>

            {/* IMAGE SECTION */}
            <div className="form-group">
              <label>Cover Image</label>

              {!imagePreview ? (
                <>
                  <div className="image-source-tabs">
                    <button
                      type="button"
                      className={`tab-btn ${
                        formData.imageType === "url" ? "active" : ""
                      }`}
                      onClick={() => handleFileTypeChange("url")}
                    >
                      Image URL
                    </button>

                    <button
                      type="button"
                      className={`tab-btn ${
                        formData.imageType === "file" ? "active" : ""
                      }`}
                      onClick={() => handleFileTypeChange("file")}
                    >
                      Upload File
                    </button>
                  </div>

                  {formData.imageType === "url" ? (
                    <div className="input-wrapper">
                      <FaLink className="input-icon" />
                      <input
                        type="https://yandex.com/images/search?text=Tropical%20island&nl=1&source=morda"
                        name="imageUrl"
                        className="form-control"
                        placeholder="Paste image URL here"
                        value={formData.imageUrl}
                        onChange={handleChange}
                      />
                    </div>
                  ) : (
                    <div
                      className="image-upload-area"
                      onClick={triggerFileSelect}
                    >
                      <FaCloudUploadAlt className="upload-icon" />
                      <p>Click to upload image</p>
                      <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        style={{ display: "none" }}
                        onChange={handleFileChange}
                      />
                    </div>
                  )}
                </>
              ) : (
                <div className="image-preview-container">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="image-preview"
                  />
                  <button
                    type="button"
                    className="remove-image-btn"
                    onClick={removeImage}
                  >
                    <FaTimes />
                  </button>
                </div>
              )}
            </div>

            {/* ACTION BUTTONS */}
            <div className="form-actions-row">
              <button type="submit" className="submit-btn">
                <FaPaperPlane /> Publish Post
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={() =>
                  setFormData({
                    title: "",
                    author: "",
                    description: "",
                    imageType: "url",
                    imageUrl: "",
                  })
                }
              >
                Clear Form
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
