import { useState } from 'react'
import '../../styles/login.css'
import loginBg from '../../assets/loginbg.png'
import logo from '../../assets/eivaalogo.png'
// import { useNavigate } from 'react-router-dom';

function Login() {
    const [showPassword, setShowPassword] = useState(false);
    // const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Add actual auth logic here later
        console.log("Logging in...");
        navigate('/dashboard');
    };

    return (
        <div className="app-container">
            {/* Background Image Layer */}
            <div className="bg-image" style={{ backgroundImage: `url(${loginBg})` }}></div>

            {/* Header */}
            <header className="app-header">
                <div className="logo-container">
                    <img src={logo} alt="Eivaa Homes Logo" className="logo" />
                </div>
                <div className="header-title">
                    Eivaa Homes ERP Tool
                </div>
            </header>

            {/* Main Content */}
            <main className="main-content">
                <div className="content-wrapper">

                    <div className="welcome-section">
                        <h1 className="welcome-title">Welcome!</h1>
                        <p className="welcome-text">
                            {/* Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
              laboris nisi ut aliquip ex ea commodo consequat. */}
                        </p>
                    </div>

                    <div className="login-card">
                        <h2 className="login-title">Login</h2>

                        <form className="login-form" onSubmit={handleLogin}>

                            <div className="input-group">
                                <input type="text" placeholder="Email" className="form-input email-input" />
                                <span className="email-suffix">@ivatechnos.com ▼</span>
                            </div>

                            <div className="input-group">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Password"
                                    className="form-input password-input"
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? '👁️' : '🚫'}
                                </button>
                            </div>

                            <div className="form-options">
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>Remember Me</span>
                                </label>
                                <a href="#" className="forgot-password">Forget Password?</a>
                            </div>

                            <button type="submit" className="login-btn">Login</button>
                        </form>
                    </div>

                </div>
            </main>
        </div>
    )
}

export default Login