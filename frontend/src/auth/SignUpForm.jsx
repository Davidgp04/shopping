import Icon from 'react-icons-kit';
import eye from 'react-icons-kit/fa/eye'
import {eyeSlash} from 'react-icons-kit/fa/eyeSlash'
// import {eyeOff} from 'react-icons-kit/feather/eyeOff';
import { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import {FaBeer} from 'react-icons/fa';


function SignUpForm() {
    const [type, setType] = useState('password');
    const [icon, setIcon] = useState(eyeSlash);
    const [passwordVisible, setPasswordVisible] = useState(false);
    const handlePasswordToggle = () => {
            if (type === 'password') {
                setType('text');
                setPasswordVisible(true);
            } else {
                setType('password');
                setPasswordVisible(false);
            }
        };

    async function handleSubmit(event) {
        event.preventDefault();
        const formElement = event.target;
        const formData = new FormData(formElement);

        // setPassword(formData.get('userPassword'));
         const password = formData.get('userPassword');

         const confirmPassword = formData.get('userConfirmPassword');
        // setConfirmPassword(formData.get('userConfirmPassword'));
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        const response = await fetch('http://localhost:3000/auth/signup', {
            method: 'POST',
            body: JSON.stringify({
                email: formData.get('userEmail'),
                password: password,
            }),
            headers: {'content-type': 'application/json'},
        });

        const responseData = await response.json();
        if (response.ok) {
            alert('Signup successful!');
            formElement.reset();
        } else {
            alert(`Signup failed: ${responseData.error}`);
        }
    }

    return (
        <div className="signup-form">
            <h1>Sign Up</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="email-input">Email</label>
                <input 
                type="email" 
                name="userEmail" 
                required 
                id="email-input" 
                autoComplete="email"
                />

                <label htmlFor="password-input">Password</label>
                {/* <input 
                type={type} 
                id="password-input" 
                name="userPassword" 
                required id="password-input"
                minLength="8"
                />

                <span onClick={handlePasswordToggle} style={{ cursor: 'pointer', marginLeft: '8px' }}>
                        {passwordVisible ? <FaEye size={20} /> : <FaEyeSlash size={20} />}
                </span> */}

                <div className="password-field">
    <input
      type={passwordVisible ? "text" : "password"}
      id="password-input"
      name="userPassword"
      required
      minLength="8"
      autoComplete="current-password"
    />

    <button
      type="button"
      className="password-toggle"
      onClick={handlePasswordToggle}
      aria-label={passwordVisible ? "Hide password" : "Show password"}
      aria-pressed={passwordVisible}
    >
      {passwordVisible ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
    </button>
  </div>

                <label htmlFor="confirm-password-input">Confirm Password</label>
                <input 
                type={type} 
                id="confirm-password-input" 
                name="userConfirmPassword" 
                required 
                minLength="8"
                />
                
                <button>Sign Up</button>
            </form>
        </div>
    );
}


export { SignUpForm };