import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Check, X, Globe, Moon, Sun, AlertCircle, HelpCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { useToast } from '../hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';

const translations = {
  es: {
    login: 'Iniciar sesión',
    register: 'Registrarse',
    forgotPassword: '¿Olvidaste tu contraseña?',
    email: 'Correo electrónico',
    password: 'Contraseña',
    fullName: 'Nombre completo',
    confirmPassword: 'Confirmar contraseña',
    rememberMe: 'Recordar sesión',
    dontHaveAccount: '¿No tienes una cuenta?',
    alreadyHaveAccount: '¿Ya tienes una cuenta?',
    createAccount: 'Crear cuenta',
    role: 'Rol',
    normalUser: 'Usuario normal',
    guest: 'Invitado',
    recoverPassword: 'Recuperar contraseña',
    sendRecoveryLink: 'Enviar enlace de recuperación',
    backToLogin: 'Volver al inicio de sesión',
    emailSent: 'Te hemos enviado un correo para restablecer tu contraseña.',
    invalidEmail: 'Correo no válido.',
    passwordsDontMatch: 'Las contraseñas no coinciden.',
    securePassword: 'Contraseña segura.',
    weakPassword: 'Contraseña débil.',
    accountLocked: 'Tu cuenta ha sido bloqueada temporalmente. Intenta de nuevo en',
    seconds: 'segundos.',
    loginSuccess: 'Inicio de sesión exitoso',
    accountCreated: 'Cuenta creada exitosamente',
    dataEntered: 'Datos ingresados correctamente',
    invalidCredentials: 'Credenciales inválidas',
    passwordRequirements: 'Requisitos de contraseña:',
    minLength: 'Mínimo 8 caracteres',
    uppercase: '1 mayúscula',
    number: '1 número',
    specialChar: '1 símbolo especial',
    privacyPolicy: 'Política de privacidad',
    termsOfUse: 'Términos de uso',
    contact: 'Contacto',
    support: 'Soporte técnico',
    rights: '© 2025 EduRA. Todos los derechos reservados.',
    helpLogin: 'Ingresa tu correo y contraseña registrados para acceder a la plataforma.',
    helpRegister: 'Completa todos los campos para crear tu nueva cuenta en EduRA.',
    helpRecover: 'Ingresa el correo asociado a tu cuenta y te enviaremos un enlace para restablecer tu contraseña.',
  },
  en: {
    login: 'Log in',
    register: 'Sign up',
    forgotPassword: 'Forgot your password?',
    email: 'Email address',
    password: 'Password',
    fullName: 'Full name',
    confirmPassword: 'Confirm password',
    rememberMe: 'Remember session',
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: 'Already have an account?',
    createAccount: 'Create account',
    role: 'Role',
    normalUser: 'Normal user',
    guest: 'Guest',
    recoverPassword: 'Recover password',
    sendRecoveryLink: 'Send recovery link',
    backToLogin: 'Back to login',
    emailSent: 'We have sent you an email to reset your password.',
    invalidEmail: 'Invalid email.',
    passwordsDontMatch: 'Passwords do not match.',
    securePassword: 'Secure password.',
    weakPassword: 'Weak password.',
    accountLocked: 'Your account has been temporarily locked. Try again in',
    seconds: 'seconds.',
    loginSuccess: 'Login successful',
    accountCreated: 'Account created successfully',
    dataEntered: 'Data entered correctly',
    invalidCredentials: 'Invalid credentials',
    passwordRequirements: 'Password requirements:',
    minLength: 'Minimum 8 characters',
    uppercase: '1 uppercase letter',
    number: '1 number',
    specialChar: '1 special character',
    privacyPolicy: 'Privacy Policy',
    termsOfUse: 'Terms of Use',
    contact: 'Contact',
    support: 'Technical Support',
    rights: '© 2025 EduRA. All rights reserved.',
    helpLogin: 'Enter your registered email and password to access the platform.',
    helpRegister: 'Complete all fields to create your new EduRA account.',
    helpRecover: 'Enter the email associated with your account and we will send you a link to reset your password.',
  },
};

const LoginPage = () => {
  const [view, setView] = useState('login');
  const [language, setLanguage] = useState('es');
  const [theme, setTheme] = useState('light');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutTime, setLockoutTime] = useState(0);
  const { toast } = useToast();

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  const [registerData, setRegisterData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'normal',
  });

  const [recoverEmail, setRecoverEmail] = useState('');

  const t = translations[language];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    let timer;
    if (lockoutTime > 0) {
      timer = setInterval(() => {
        setLockoutTime((prev) => {
          if (prev <= 1) {
            setFailedAttempts(0);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [lockoutTime]);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    const hasMinLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return {
      isValid: hasMinLength && hasUppercase && hasNumber && hasSpecialChar,
      hasMinLength,
      hasUppercase,
      hasNumber,
      hasSpecialChar,
    };
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (lockoutTime > 0) {
      toast({
        title: t.accountLocked,
        description: `${lockoutTime} ${t.seconds}`,
        variant: 'destructive',
      });
      return;
    }

    if (!validateEmail(loginData.email)) {
      toast({
        title: t.invalidEmail,
        variant: 'destructive',
      });
      return;
    }

    // Simulación de login (sin backend)
    if (loginData.email && loginData.password) {
      // Simulación: 70% de éxito, 30% de fallo para probar el bloqueo
      const success = Math.random() > 0.3;
      
      if (success) {
        setFailedAttempts(0);
        toast({
          title: t.loginSuccess,
          description: t.dataEntered,
          className: 'bg-green-500 text-white',
        });
        console.log('Login data:', { ...loginData, rememberMe });
      } else {
        const newAttempts = failedAttempts + 1;
        setFailedAttempts(newAttempts);
        
        if (newAttempts >= 3) {
          setLockoutTime(60);
          toast({
            title: t.accountLocked,
            description: `60 ${t.seconds}`,
            variant: 'destructive',
          });
        } else {
          toast({
            title: t.invalidCredentials,
            description: `${t.invalidCredentials}. Intento ${newAttempts} de 3`,
            variant: 'destructive',
          });
        }
      }
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (!validateEmail(registerData.email)) {
      toast({
        title: t.invalidEmail,
        variant: 'destructive',
      });
      return;
    }

    const passwordValidation = validatePassword(registerData.password);
    if (!passwordValidation.isValid) {
      toast({
        title: t.weakPassword,
        variant: 'destructive',
      });
      return;
    }

    if (registerData.password !== registerData.confirmPassword) {
      toast({
        title: t.passwordsDontMatch,
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: t.accountCreated,
      description: t.dataEntered,
      className: 'bg-green-500 text-white',
    });
    console.log('Register data:', registerData);
    
    // Reset form and go to login
    setRegisterData({
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'normal',
    });
    setTimeout(() => setView('login'), 1500);
  };

  const handleRecover = (e) => {
    e.preventDefault();

    if (!validateEmail(recoverEmail)) {
      toast({
        title: t.invalidEmail,
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: t.emailSent,
      className: 'bg-green-500 text-white',
    });
    console.log('Recovery email sent to:', recoverEmail);
    setRecoverEmail('');
    setTimeout(() => setView('login'), 2000);
  };

  const passwordValidation = validatePassword(registerData.password);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'dark bg-slate-900' : 'bg-gradient-to-br from-blue-50 via-white to-cyan-50'}`}>
      {/* Header */}
      <header className="w-full border-b border-blue-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="https://customer-assets.emergentagent.com/job_ar-learning-auth/artifacts/cz2og0m9_image.png" 
              alt="EduRA Logo" 
              className="h-10 w-10 object-contain"
            />
            <div>
              <h1 className="text-xl font-bold text-blue-700 dark:text-blue-400">EduRA</h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">Plataforma de Aprendizaje en RA</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-32">
                <Globe className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
            
            <Button
              variant="outline"
              size="icon"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="hover:scale-105 transition-transform"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 flex items-center justify-center min-h-[calc(100vh-140px)]">
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-blue-100 dark:border-slate-700 overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-6 text-white">
              <h2 className="text-2xl font-bold mb-2">
                {view === 'login' && t.login}
                {view === 'register' && t.register}
                {view === 'recover' && t.recoverPassword}
              </h2>
              <div className="flex items-center gap-2">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-4 w-4" />
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                      <p>
                        {view === 'login' && t.helpLogin}
                        {view === 'register' && t.helpRegister}
                        {view === 'recover' && t.helpRecover}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>

            <div className="p-8">
              {/* Login Form */}
              {view === 'login' && (
                <form onSubmit={handleLogin} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">{t.email}</Label>
                    <Input
                      id="login-email"
                      type="email"
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      className={`transition-all ${validateEmail(loginData.email) && loginData.email ? 'border-green-500 dark:border-green-500' : ''}`}
                      disabled={lockoutTime > 0}
                    />
                    {loginData.email && validateEmail(loginData.email) && (
                      <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                        <Check className="h-3 w-3" /> {t.dataEntered}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="login-password">{t.password}</Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        value={loginData.password}
                        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                        disabled={lockoutTime > 0}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
                        disabled={lockoutTime > 0}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="remember" 
                        checked={rememberMe}
                        onCheckedChange={setRememberMe}
                        disabled={lockoutTime > 0}
                      />
                      <label htmlFor="remember" className="text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
                        {t.rememberMe}
                      </label>
                    </div>
                    <button
                      type="button"
                      onClick={() => setView('recover')}
                      className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                    >
                      {t.forgotPassword}
                    </button>
                  </div>

                  {lockoutTime > 0 && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                      <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                      <p className="text-sm text-red-600 dark:text-red-400">
                        {t.accountLocked} {lockoutTime} {t.seconds}
                      </p>
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 transition-all transform hover:scale-[1.02]" 
                    disabled={lockoutTime > 0}
                  >
                    {t.login}
                  </Button>

                  <p className="text-center text-sm text-slate-600 dark:text-slate-400">
                    {t.dontHaveAccount}{' '}
                    <button
                      type="button"
                      onClick={() => setView('register')}
                      className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-semibold transition-colors"
                    >
                      {t.register}
                    </button>
                  </p>
                </form>
              )}

              {/* Register Form */}
              {view === 'register' && (
                <form onSubmit={handleRegister} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="register-name">{t.fullName}</Label>
                    <Input
                      id="register-name"
                      type="text"
                      value={registerData.fullName}
                      onChange={(e) => setRegisterData({ ...registerData, fullName: e.target.value })}
                      className={`transition-all ${registerData.fullName.length > 2 ? 'border-green-500 dark:border-green-500' : ''}`}
                    />
                    {registerData.fullName.length > 2 && (
                      <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                        <Check className="h-3 w-3" /> {t.dataEntered}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-email">{t.email}</Label>
                    <Input
                      id="register-email"
                      type="email"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                      className={`transition-all ${validateEmail(registerData.email) && registerData.email ? 'border-green-500 dark:border-green-500' : registerData.email && !validateEmail(registerData.email) ? 'border-red-500 dark:border-red-500' : ''}`}
                    />
                    {registerData.email && validateEmail(registerData.email) && (
                      <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                        <Check className="h-3 w-3" /> {t.dataEntered}
                      </p>
                    )}
                    {registerData.email && !validateEmail(registerData.email) && (
                      <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                        <X className="h-3 w-3" /> {t.invalidEmail}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-password">{t.password}</Label>
                    <div className="relative">
                      <Input
                        id="register-password"
                        type={showPassword ? 'text' : 'password'}
                        value={registerData.password}
                        onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                        className={`transition-all ${passwordValidation.isValid ? 'border-green-500 dark:border-green-500' : registerData.password ? 'border-yellow-500 dark:border-yellow-500' : ''}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {registerData.password && (
                      <div className="space-y-1 p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">{t.passwordRequirements}</p>
                        <div className="flex items-center gap-2 text-xs">
                          {passwordValidation.hasMinLength ? (
                            <Check className="h-3 w-3 text-green-600 dark:text-green-400" />
                          ) : (
                            <X className="h-3 w-3 text-red-600 dark:text-red-400" />
                          )}
                          <span className={passwordValidation.hasMinLength ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                            {t.minLength}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          {passwordValidation.hasUppercase ? (
                            <Check className="h-3 w-3 text-green-600 dark:text-green-400" />
                          ) : (
                            <X className="h-3 w-3 text-red-600 dark:text-red-400" />
                          )}
                          <span className={passwordValidation.hasUppercase ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                            {t.uppercase}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          {passwordValidation.hasNumber ? (
                            <Check className="h-3 w-3 text-green-600 dark:text-green-400" />
                          ) : (
                            <X className="h-3 w-3 text-red-600 dark:text-red-400" />
                          )}
                          <span className={passwordValidation.hasNumber ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                            {t.number}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          {passwordValidation.hasSpecialChar ? (
                            <Check className="h-3 w-3 text-green-600 dark:text-green-400" />
                          ) : (
                            <X className="h-3 w-3 text-red-600 dark:text-red-400" />
                          )}
                          <span className={passwordValidation.hasSpecialChar ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                            {t.specialChar}
                          </span>
                        </div>
                        {passwordValidation.isValid && (
                          <p className="text-xs text-green-600 dark:text-green-400 font-semibold mt-2">
                            ✓ {t.securePassword}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-confirm">{t.confirmPassword}</Label>
                    <div className="relative">
                      <Input
                        id="register-confirm"
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={registerData.confirmPassword}
                        onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                        className={`transition-all ${registerData.confirmPassword && registerData.password === registerData.confirmPassword ? 'border-green-500 dark:border-green-500' : registerData.confirmPassword && registerData.password !== registerData.confirmPassword ? 'border-red-500 dark:border-red-500' : ''}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {registerData.confirmPassword && registerData.password === registerData.confirmPassword && (
                      <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                        <Check className="h-3 w-3" /> Las contraseñas coinciden
                      </p>
                    )}
                    {registerData.confirmPassword && registerData.password !== registerData.confirmPassword && (
                      <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                        <X className="h-3 w-3" /> {t.passwordsDontMatch}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-role">{t.role}</Label>
                    <Select value={registerData.role} onValueChange={(value) => setRegisterData({ ...registerData, role: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="normal">{t.normalUser}</SelectItem>
                        <SelectItem value="guest">{t.guest}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 transition-all transform hover:scale-[1.02]">
                    {t.createAccount}
                  </Button>

                  <p className="text-center text-sm text-slate-600 dark:text-slate-400">
                    {t.alreadyHaveAccount}{' '}
                    <button
                      type="button"
                      onClick={() => setView('login')}
                      className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-semibold transition-colors"
                    >
                      {t.login}
                    </button>
                  </p>
                </form>
              )}

              {/* Recover Password Form */}
              {view === 'recover' && (
                <form onSubmit={handleRecover} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="recover-email">{t.email}</Label>
                    <Input
                      id="recover-email"
                      type="email"
                      value={recoverEmail}
                      onChange={(e) => setRecoverEmail(e.target.value)}
                      className={`transition-all ${validateEmail(recoverEmail) && recoverEmail ? 'border-green-500 dark:border-green-500' : ''}`}
                    />
                    {recoverEmail && validateEmail(recoverEmail) && (
                      <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                        <Check className="h-3 w-3" /> {t.dataEntered}
                      </p>
                    )}
                  </div>

                  <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 transition-all transform hover:scale-[1.02]">
                    {t.sendRecoveryLink}
                  </Button>

                  <button
                    type="button"
                    onClick={() => setView('login')}
                    className="w-full text-center text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                  >
                    {t.backToLogin}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-blue-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-6 mb-3">
            <a href="#" className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors">
              {t.privacyPolicy}
            </a>
            <a href="#" className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors">
              {t.termsOfUse}
            </a>
            <a href="#" className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors">
              {t.contact}
            </a>
            <a href="#" className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors">
              {t.support}
            </a>
          </div>
          <p className="text-center text-sm text-slate-600 dark:text-slate-400">{t.rights}</p>
        </div>
      </footer>
    </div>
  );
};

export default LoginPage;