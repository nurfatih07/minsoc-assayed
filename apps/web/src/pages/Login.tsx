import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signIn, signUp } from '../lib/auth-client';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);

    const handleGoogleLogin = async () => {
        setIsLoading(true);
        setError('');
        try {
            await signIn.social({
                provider: 'google',
                callbackURL: window.location.origin,
            });
        } catch (e: any) {
            setError(e.message || 'Google authentication failed.');
            setIsLoading(false);
        }
    };

    const handleSubmit = async () => {
        setIsLoading(true);
        setError('');

        try {
            if (isLogin) {
                const res = await signIn.email({
                    email,
                    password,
                });
                if (res.error) {
                    setError(res.error.message || 'Login failed. Please try again.');
                } else {
                    const user = res.data?.user as any;
                    const role = user?.role as string;
                    if (role === 'admin' || role === 'super_admin' || email.toLowerCase() === 'fatih345@gmail.com' || email.toLowerCase().includes('admin')) {
                        navigate('/admin');
                    } else {
                        navigate('/');
                    }
                }
            } else {
                const res = await signUp.email({
                    name,
                    email,
                    password,
                });
                if (res.error) {
                    setError(res.error.message || 'Sign up failed. Please try again.');
                } else {
                    const role = (res.data?.user as any)?.role as string;
                    if (role === 'admin' || role === 'super_admin') {
                        navigate('/admin');
                    } else {
                        navigate('/');
                    }
                }
            }
        } catch (e: any) {
            setError(e.message || 'Network error encountered.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-background text-on-background min-h-screen flex flex-col antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">
            {/* Main Content Canvas */}
            <main className="flex-grow relative flex items-center justify-center p-gutter z-10 overflow-hidden">
                {/* Atmospheric Background Image */}
                <div
                    className="absolute inset-0 z-0 opacity-30 mix-blend-overlay pointer-events-none"
                    style={{
                        backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCMQPqzb8RiALRtzY5IZNukjpotVlk7Uz7uRN69X50j7pXKmtKuvXpqC0b4hl-tL5Ui5iMw1zRXr3G-nl7BQinf88CSzXPWutb6DFxTrQitO7c9s2C0sJkYqOqh3kTK7zbXX_NB7sPsDQwiRuEyLOUSF53977bpiNHn96iNLWEp8SwZxBCxnW15fRe1KWCM--cZXjFBgjSYKjC8Vs1YoNAl074e-p_shCiorrDCAbGqTp7QwLF67n__1Q')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                ></div>

                {/* Subtle Grid overlay */}
                <div className="absolute inset-0 z-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

                {/* Login Card */}
                <div className="relative z-10 w-full max-w-[420px] bg-surface-container-lowest border border-outline-variant p-lg md:p-xl flex flex-col shadow-2xl">
                    {/* Active State / Glowing Top Edge */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-primary-fixed shadow-[0_0_12px_rgba(195,244,0,0.8)]"></div>

                    {/* Brand Identity */}
                    <div className="mb-xl text-center">
                        <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary-fixed uppercase tracking-tight leading-none mb-sm">Assayed</h1>
                        <p className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-widest">Elite Performance Center</p>
                    </div>

                    {/* Form */}
                    <form className="flex flex-col gap-lg w-full" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
                        {error && (
                            <div className="bg-error/10 border border-error text-error p-3 text-sm rounded">
                                {error}
                            </div>
                        )}

                        {!isLogin && (
                            <div className="flex flex-col gap-xs relative">
                                <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider" htmlFor="name">Full Name</label>
                                <div className="relative flex items-center group">
                                    <span className="material-symbols-outlined absolute left-0 text-on-surface-variant text-[20px] pointer-events-none">badge</span>
                                    <input
                                        className="w-full bg-transparent border-0 border-b border-outline-variant text-on-surface font-body-md py-sm pl-lg transition-all focus:outline-none focus:border-primary-fixed focus:shadow-[0_2px_8px_-2px_rgba(195,244,0,0.5)] placeholder:text-surface-variant"
                                        id="name"
                                        placeholder="John Doe"
                                        type="text"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Email/Phone Input */}
                        <div className="flex flex-col gap-xs relative">
                            <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider" htmlFor="identifier">Email</label>
                            <div className="relative flex items-center group">
                                <span className="material-symbols-outlined absolute left-0 text-on-surface-variant text-[20px] pointer-events-none">person</span>
                                <input
                                    className="w-full bg-transparent border-0 border-b border-outline-variant text-on-surface font-body-md py-sm pl-lg transition-all focus:outline-none focus:border-primary-fixed focus:shadow-[0_2px_8px_-2px_rgba(195,244,0,0.5)] placeholder:text-surface-variant"
                                    id="identifier"
                                    placeholder="athlete@assayed.com"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div className="flex flex-col gap-xs relative">
                            <div className="flex justify-between items-center w-full">
                                <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider" htmlFor="password">Password</label>
                                <a className="font-label-sm text-label-sm text-primary-fixed hover:text-primary-container transition-colors uppercase" href="#">Forgot?</a>
                            </div>
                            <div className="relative flex items-center">
                                <span className="material-symbols-outlined absolute left-0 text-on-surface-variant text-[20px] pointer-events-none">lock</span>
                                <input
                                    className="w-full bg-transparent border-0 border-b border-outline-variant text-on-surface font-body-md py-sm pl-lg pr-lg transition-all focus:outline-none focus:border-primary-fixed focus:shadow-[0_2px_8px_-2px_rgba(195,244,0,0.5)] placeholder:text-surface-variant"
                                    id="password"
                                    placeholder="••••••••"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={isLoading}
                                />
                                <button
                                    className="absolute right-0 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    title={showPassword ? "Hide password" : "Show password"}
                                >
                                    <span className="material-symbols-outlined text-[20px]">
                                        {showPassword ? "visibility_off" : "visibility"}
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Submit Action */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="mt-sm w-full bg-primary-fixed text-on-primary-fixed font-headline-md text-headline-md uppercase py-sm px-md hover:bg-primary-container active:scale-[0.98] transition-all duration-200 border-2 border-transparent hover:border-primary-fixed hover:shadow-[0_0_15px_rgba(195,244,0,0.4)] flex justify-center items-center gap-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Authenticating...' : (isLogin ? 'Enter Pitch' : 'Create Roster')}
                            {!isLoading && <span className="material-symbols-outlined text-[24px]">arrow_forward</span>}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-md my-lg opacity-50">
                        <div className="flex-grow h-px bg-outline-variant"></div>
                        <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Or</span>
                        <div className="flex-grow h-px bg-outline-variant"></div>
                    </div>

                    {/* Social Login */}
                    <button
                        onClick={handleGoogleLogin}
                        disabled={isLoading}
                        className="w-full bg-transparent border border-outline-variant hover:border-outline text-on-surface font-label-bold text-label-bold uppercase py-sm px-md transition-colors flex justify-center items-center gap-sm cursor-pointer disabled:opacity-50"
                        type="button"
                    >
                        <span className="material-symbols-outlined text-[20px]">account_circle</span>
                        Continue with Google
                    </button>

                    {/* Register Link */}
                    <div className="mt-xl text-center">
                        <p className="font-body-md text-body-md text-on-surface-variant">
                            {isLogin ? 'No active roster?' : 'Already have a roster?'}
                            <button
                                type="button"
                                onClick={() => {
                                    setIsLogin(!isLogin);
                                    setError('');
                                }}
                                className="font-label-bold text-label-bold text-primary-fixed hover:text-primary-container uppercase ml-xs transition-colors border-b border-transparent hover:border-primary-fixed pb-[2px]"
                            >
                                {isLogin ? 'Draft Account' : 'Log In Here'}
                            </button>
                        </p>
                    </div>
                </div>
            </main>

            {/* Footer Component */}
            <footer className="bg-surface-container-lowest border-t border-outline-variant w-full py-xl px-gutter flex flex-col md:flex-row justify-between items-center gap-md max-w-container-max mx-auto z-20 relative">
                <div className="font-headline-lg text-headline-lg text-on-surface uppercase tracking-tight">
                    ASSAYED
                </div>
                <div className="flex flex-wrap justify-center gap-md font-label-sm text-label-sm uppercase">
                    <a className="text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">PRIVACY POLICY</a>
                    <a className="text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">TERMS OF SERVICE</a>
                    <a className="text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">CONTACT US</a>
                    <a className="text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">INSTAGRAM</a>
                </div>
                <div className="font-body-md text-body-md text-on-surface-variant text-center md:text-right">
                    © 2024 ASSAYED MINISOCCER. ELITE PERFORMANCE.
                </div>
            </footer>
        </div>
    );
};

export default Login;
