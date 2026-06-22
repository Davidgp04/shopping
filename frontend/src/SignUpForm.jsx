// import {Icon} from 'react-icons-kit';
// import {eye} from 'react-icons-kit/feather/eye';
// import {eyeOff} from 'react-icons-kit/feather/eyeOff';

function SignUpForm() {
    // const [type, setType] = useState('password');
    // const [icon, setIcon] = useState(eyeOff);
    // const handlePasswordToggle = () => {
    //     if (type === 'password') {
    //         setIcon(eye);
    //         setType('text');
    //     } else {
    //         setIcon(eyeOff);
    //         setType('password');
    //     }
    // }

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
                autocomplete="email"
                />

                <label htmlFor="password-input">Password</label>
                <input 
                type="password" 
                id="password-input" 
                name="userPassword" 
                required id="password-input"
                minlength="8"
                />

                {/* <span onClick={handlePasswordToggle}>
                    <Icon className="absolute mr-10" icon={icon} size={25}/>
                </span> */}

                <label htmlFor="confirm-password-input">Confirm Password</label>
                <input 
                type="password" 
                id="confirm-password-input" 
                name="userConfirmPassword" 
                required 
                id="confirm-password-input"
                minlength="8"
                />
                <button>Sign Up</button>
            </form>
        </div>
    );
}


export { SignUpForm };