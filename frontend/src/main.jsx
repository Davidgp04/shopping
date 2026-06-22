import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {SignUpForm} from './SignUpForm.jsx'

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
  <StrictMode>
    <SignUpForm />
  </StrictMode>,
)
