import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './auth/App.jsx'
import {SignUpForm} from './auth/SignUpForm.jsx'
import { FaFirefoxBrowser } from 'react-icons/fa'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function MyList(){
  const items = ['Blue', 'Green', 'Red'];
  return (
    <ul> 
      {items.map(item => 
        <li key={item}>{item}</li>
      )}
    </ul>
  )
}

function UserList(){
  const users = [
      { id: 1, name: 'John', age: 30 },
  { id: 2, name: 'Jane', age: 25 },
  { id: 3, name: 'Bob', age: 35 },
  ];
  return (
    <ul>
      {users.map(user => 
        <li key={user.id}>{user.name} is {user.age} years old.</li>
      )}
    </ul>
  );
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <StrictMode>
    <nav>
      <Link to="/signup">Sign Up</Link> | {" "}
      <Link to="/login">Login</Link> | {" "}
    </nav>

    <Routes>
      <Route path="/signup" element={<SignUpForm />} />
    </Routes>
  </StrictMode>
  </BrowserRouter>
)
