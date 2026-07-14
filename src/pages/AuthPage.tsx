import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useToast } from '../context/toast-context';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const registerSchema = z.object({
  name: z.string().min(2, 'Enter your name'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;
type RegisterForm = z.infer<typeof registerSchema>;

export function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const navigate = useNavigate();
  const { toast } = useToast();

  const loginForm = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });
  const registerForm = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });

  const onLogin = (data: LoginForm) => {
    void data;
    toast('Welcome back!', 'success');
    navigate('/account');
  };

  const onRegister = (data: RegisterForm) => {
    void data;
    toast('Account created — welcome to Aurelin!', 'success');
    navigate('/account');
  };

  return (
    <div className="container-page flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="font-display text-h2 font-bold text-text-primary">
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="mt-2 text-text-secondary">
            {mode === 'login'
              ? 'Sign in to access your account and orders.'
              : 'Join Aurelin for a faster checkout and order tracking.'}
          </p>
        </div>

        {/* Toggle */}
        <div className="mb-6 flex rounded-btn border border-border bg-surface p-1">
          {(['login', 'register'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`relative flex-1 rounded-btn py-2 text-sm font-medium capitalize transition-colors ${
                mode === m ? 'text-text-primary' : 'text-text-muted hover:text-text-primary'
              }`}
            >
              {mode === m && (
                <motion.div
                  layoutId="auth-tab"
                  className="absolute inset-0 rounded-btn bg-card shadow-light"
                  transition={{ duration: 0.2 }}
                />
              )}
              <span className="relative">{m === 'login' ? 'Sign In' : 'Register'}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {mode === 'login' ? (
            <motion.form
              key="login"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              onSubmit={loginForm.handleSubmit(onLogin)}
              className="space-y-4"
            >
              <Input
                label="Email"
                type="email"
                icon={<Mail className="h-4 w-4" />}
                {...loginForm.register('email')}
                error={loginForm.formState.errors.email?.message}
              />
              <Input
                label="Password"
                type="password"
                icon={<Lock className="h-4 w-4" />}
                {...loginForm.register('password')}
                error={loginForm.formState.errors.password?.message}
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => toast('Password reset link sent to your email', 'info')}
                  className="text-sm text-text-secondary hover:text-text-primary"
                >
                  Forgot password?
                </button>
              </div>
              <Button type="submit" size="lg" className="w-full">
                Sign in <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.form>
          ) : (
            <motion.form
              key="register"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              onSubmit={registerForm.handleSubmit(onRegister)}
              className="space-y-4"
            >
              <Input
                label="Full name"
                icon={<UserIcon className="h-4 w-4" />}
                {...registerForm.register('name')}
                error={registerForm.formState.errors.name?.message}
              />
              <Input
                label="Email"
                type="email"
                icon={<Mail className="h-4 w-4" />}
                {...registerForm.register('email')}
                error={registerForm.formState.errors.email?.message}
              />
              <Input
                label="Password"
                type="password"
                icon={<Lock className="h-4 w-4" />}
                {...registerForm.register('password')}
                error={registerForm.formState.errors.password?.message}
              />
              <Button type="submit" size="lg" className="w-full">
                Create account <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
