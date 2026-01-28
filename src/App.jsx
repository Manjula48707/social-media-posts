
// import './App.css';

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Feed from './pages/Feed';
import UserList from './pages/UserList';
import NewPost from './pages/NewPost';
import NewUser from './pages/NewUser';

function App() {

  return (
    <div className='w-full mx-auto  font-sans text-sm '>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path='/' element={<Feed />} />
          <Route path='/users' element={<UserList />} />
          <Route path='/newpost' element={<NewPost />} />
          <Route path='/newuser' element={<NewUser />} />
          {/* <Route path='/adduser' element={<NewUser/> } /> */}
          <Route path='*' element={<h2 className='font-bold text-red-700'>Page not found! </h2>} />
          {/* <Link to="/newpost">{<NewPost/>}</Link> */}
        </Routes>
      </BrowserRouter>
    </div>

  )
}

export default App;

