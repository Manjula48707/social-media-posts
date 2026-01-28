import React, { useEffect, useState } from "react";

const ActiveUsersCard = ({ post }) => {

  return (
    <div className="flex items-center justify-between my-2" >

      <div className="my-2">
        <h3 className="font-semibold"> {post.name}</h3>
        <p className="font-light text-xs" > @{post.username}</p >
      </div>
      <div >
        <span className="px-2 border border-gray-300 rounded-lg bg-gray-100" >Active</span>
      </div>
    </div>


  )
}

export default ActiveUsersCard;