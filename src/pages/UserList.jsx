import React, { useState, useEffect } from "react";
import UserCard from "../components/UserCard";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserPlus } from '@fortawesome/free-solid-svg-icons';
import { Link } from "react-router-dom";


function UserList() {

  const [users, setUsers] = useState([]);
  const [following, setFollowing] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // console.log("useeffect ran...");
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUsers();
  }, []);

  function handleFollowButton(userId) {

    setFollowing(prev => {
      const isFollowing = prev[userId];
      setMessage(isFollowing ? "Unfollowed user" : "Following user");
      setTimeout(() => {
        setMessage("");
      }, 2000)
      return { ...prev, [userId]: !isFollowing };
    })

  }

  return (

    <div className="flex-col">

      <div className="flex justify-between my-5">
        <h1 className="inline font-bold text-3xl">All Users</h1>
        <Link to="/newuser" className="text-amber-50  bg-black px-3 rounded-lg flex gap-3 items-center"><FontAwesomeIcon icon={faUserPlus} /><span>Add User</span></Link>
      </div>
      <div className="grid gap-5  sm:grid-cols-2  lg:grid-cols-3 text-sm px-5  ">
        {

          users.map(user => (
            <UserCard key={user.id}
              user={user}
              isFollowing={following[user.id]}
              onFollow={handleFollowButton}
            />

          ))}


      </div>

    </div>


  )
}

export default UserList;