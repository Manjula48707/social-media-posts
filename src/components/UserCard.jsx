import React from "react";

function UserCard({user, isFollowing, onFollow}){

  return (
    <div key={user.id} className="flex-col h-43 px-5  border border-gray-200 rounded-lg py-8 "> 
          {/* <div className="flex-row  justify-between  "> */}
          <div  className="flex justify-between " >

            <div className="flex-col">
            <h3 className="font-bold text-lg">{user.name}</h3>
            <span className="font-light text-sm">@{user.username}</span>
            </div>


            <span className="inline-block bg-gray-200 h-6 w-15 text-center rounded-lg">active</span> 
              </div> 
            {/* </div> */}
          
           <div><button className={`bg-black text-amber-50 w-full my-5 h-10 rounded-lg  ${
        isFollowing
          ? "bg-gray-300 text-gray-800"   :  "bg-black text-amber-50"
      }`} onClick={()=>onFollow(user.id)}> {isFollowing ? "Following" : "Follow"}</button>
      </div>
      </div>
      
  )
}

export default UserCard;