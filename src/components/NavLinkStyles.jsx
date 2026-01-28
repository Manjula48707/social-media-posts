
const LinkClass = ({ isActive }) =>
  `px-4 py-2 rounded-lg  transition ${isActive ? "bg-black text-white" : "bg-white text-black hover:bg-gray-100"}`



export default LinkClass;

// const LinkClass = ({ isActive }) =>
//   `px-4 py-2 rounded-lg transition ${
//     isActive
//       ? "bg-black text-white"
//       : "bg-white text-black hover:bg-gray-100"
//   }`;

