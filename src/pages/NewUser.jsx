import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";

function NewUser() {

  const [fullName, setFullName] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState("");
  const navigate = useNavigate();


  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!fullName) { newErrors.fullName = "Please fill Out this field." }
    if (!userName) { newErrors.fullName = "Please fill Out this field." }
    if (!email) { newErrors.fullName = "Please fill Out this field." }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    Object.errors = {};
    const newUser = { fullName, userName, email };
    console.log(newUser);

    setFullName("");
    setUserName("");
    setEmail("");

    navigate("/");

  }
  return (
    <div className="flex-col border border-gray-300 w-2xl mx-auto my-6 p-5 rounded-xl ">
      <div className="flex-row">
        <h1 className="font-medium text-base">Create New User </h1>
        <p className="my-2 text-base">Add a new user to the social media platform</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Full Name</label>
          <input type="text" placeholder="John Doe" required onChange={(e) => setFullName(e.target.value)}
            className={`block bg-gray-100 w-full h-10 px-5 rounded-lg my-1 border ${errors.fullName ? "border-gray-700" : "border-gray-300"}`}
          />
          {
            errors.fullName && (
              <p>{errors.fullName}</p>
            )
          }
        </div>
        <div>
          <label>Username</label>
          <input type="text" placeholder="Johndoe" required onChange={(e) => setUserName(e.target.value)}
            className={`block bg-gray-100 w-full h-10 px-5  rounded-lg my-1 ${errors.userName ? "border-gray-700" : "border-gray-300"}`}
          />
          {errors.userName && (
            <p>{errors.userName}</p>
          )}
        </div>
        <div>
          <label>Email</label>
          <input type="email" required placeholder="john@example.com" onChange={(e) => setEmail(e.target.value)}
            className={`block bg-gray-100 w-full h-10 px-5 rounded-lg my-1 ${errors.email ? "border-gray-700" : "border-gray-300"}`} />
          {
            errors.email && (
              <p>errors.email</p>
            )
          }
        </div>
        <div className="flex gap-5 items-center ">
          <button type="submit" className="bg-black rounded-lg text-white px-5 py-2 my-5"

          >Create User</button>
          <Link to="/" className="px-5 py-2 my-5 border border-gray-300 rounded-lg" >Cancel</Link>
        </div>
      </form>
    </div>

  )

}

export default NewUser;