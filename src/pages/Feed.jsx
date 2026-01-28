import React, { useEffect, useState } from "react";
import FeedCard from "../components/FeedCard";
import ActiveUsersCard from "../components/ActiveUsersCard";


function Feed() {
  const [feedData, setFeedData] = useState([]);
  const [activeUsers, setActiveUsers] = useState([]);

  const BASE_URL = "https://jsonplaceholder.typicode.com";

  useEffect(() => {

    // fetch('https://jsonplaceholder.typicode.com/posts')
    //   .then(res => res.json())
    //   .then(data => {
    //     setPosts(data.slice(0, 3));
    //   })
    //   .catch(err => console.log(err));

    Promise.all([fetch(BASE_URL + "/users").then(res => res.json()),
    fetch(BASE_URL + "/posts").then(res => res.json()),
    fetch(BASE_URL + "/comments").then(res => res.json())

    ]).then(([users, posts, comments]) => {
      const userData = posts.slice(0, 10).map(post => {
        const user = users.find(u => u.id === post.userId);
        const comment = comments.filter(c => c.postId === post.id);

        return {
          id: post.id,
          body: post.body,
          name: user.name,
          username: user.username,
          commentscount: comment.length,
        }
      })
      const activeUsers = users.slice(0, 5);


      setFeedData(userData);
      setActiveUsers(activeUsers);
    })

  }, [])


  return (


    <div className="flex w-[90%] mx-auto my-1 gap-5 ">
      <div className="flex-row w-3/4 mx-auto items-center">
        {feedData.map(item => (
          <FeedCard key={item.id} post={item} />
        )

        )}
      </div>
      <div className="flex-col w-1/4 mx-auto border border-gray-300 my-5 rounded-2xl h-full">
        <div className="p-5">
          <h2 className="font-bold text-base">Active Users</h2>
          {activeUsers.slice(0, 5).map(user => (
            <ActiveUsersCard key={user.id} post={user} />
          )
          )}
        </div>
      </div>
    </div>
  )

}

export default Feed;