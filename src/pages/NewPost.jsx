import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";

function NewPost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!title) {
      newErrors.title = "Please fill Out this field."
    }
    if (!content) {
      newErrors.content = "Please fill Out this field."
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const newPost = { title, content }
    console.log(newPost);

    setTitle("");
    setContent("");

    navigate("/")
  }

  return (
    <div className="flex-col gap-1 w-2xl border border-gray-200 my-6 rounded-lg p-5 items-center text-base mx-auto">
      <div className="flex-col items-center ">
        <h1 className="font-medium">Create New Post</h1>
        <p className=" my-2">Share your thoughts with the community</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block font-medium">Title</label>
          <input type="text" value={title} placeholder="Enter post title"
            onChange={(e) => setTitle(e.target.value)} required
            className={` bg - gray - 100 rounded-lg w-full py-1.5 px-5 border ${errors.title ? "border-gray-700" : "border-gray-300"}`}
          />
          {errors.title && (
            <p>
              {errors.title}
            </p>
          )}

        </div>
        <div>
          <label className="block font-medium">Content</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} required placeholder="What's on your mind?" rows={8}
            className={`bg-gray-100 rounded-lg w-full px-5 border ${errors.content ? "border-gray-700" : "border-gray-300"} `}
          />
          {errors.content && (
            <p>
              {errors.content}
            </p>
          )}
        </div>
        <div className="flex gap-3 ">
          <button type="submit" className="bg-black text-amber-50 rounded-lg px-5 py-2">Publish Post</button>
          <Link to="/" className="border border-gray-200 px-4 py-2 rounded-lg">Cancel</Link>
        </div>
      </form>
    </div>
  )
}

export default NewPost;