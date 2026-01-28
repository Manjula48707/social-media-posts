import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as solidHeart } from "@fortawesome/free-solid-svg-icons";
import { faHeart as regularHeart, faComment as farComment } from "@fortawesome/free-regular-svg-icons";


const FeedCard = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(Math.floor(Math.random() * 100))
  function handleLikes() {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setLiked(!liked);

  }

  return (
    <div key={post.postId} className=" flex-row border border-gray-300 my-5 p-5 rounded-2xl ">
      {/* <div>
    {item.name?.[0]}
  </div> */}
      <div className="fles-row ">

        <h3 className="font-bold text-base ">{post.name}</h3>
        <p >@{post.username}  1day ago</p>
        <p className="my-6 text-base">{post.body}</p>
      </div>
      <div className="flex gap-10">
        <button onClick={handleLikes}><FontAwesomeIcon icon={liked ? solidHeart : regularHeart} className={liked ? "text-red-600" : "text-gray-900"} />  {likes} </button>
        <button><FontAwesomeIcon icon={farComment} /> 3</button>

      </div>
    </div>
  )




}

export default FeedCard;