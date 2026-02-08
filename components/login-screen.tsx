'use client';

import React, { useState } from 'react';
import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { AccessibleInputEnhanced } from '@/components/accessible/accessible-input-enhanced';
import { FormErrorSummary } from '@/components/accessible/form-error-summary';
import { useFormErrors } from '@/hooks/use-accessibility';
import { Heart } from 'lucide-react';

type UserRole = 'volunteer' | 'administrator';

export function LoginScreen() {
  const { setUser, setCurrentPage, language, setLanguage } = useApp();
  const t = useTranslation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [role, setRole] = useState<UserRole>('volunteer');
  const { errors, addError, clearErrors } = useFormErrors();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();

    // Validation
    if (!username) {
      addError('username', 'Le nom d\'utilisateur est requis');
      return;
    }
    if (!password) {
      addError('password', 'Le mot de passe est requis');
      return;
    }

    setUser({
      id: '1',
      name: username,
      role,
      email: `${username}@omnia.org`,
    });
    // Route administrators to dashboard, volunteers to families
    setCurrentPage(role === 'administrator' ? 'dashboard' : 'families');
  };

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="fixed inset-0 w-screen h-screen overflow-y-auto bg-gradient-to-br from-background via-background to-muted flex items-center justify-center"
    >
      {/* Language Switcher - Top Right */}
      <div className="fixed top-4 right-4 md:top-6 md:right-6 flex gap-2 z-50">
        {(['fr', 'en', 'ar'] as const).map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
              language === lang
                ? 'bg-primary text-primary-foreground'
                : 'bg-card text-foreground hover:bg-muted'
            }`}
          >
            {lang.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Centered Login Card */}
      <div className="w-full max-w-md px-4 py-12 animate-login-fade-in">
        {/* Logo & Mission */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
            <Heart className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            OMNIA
          </h1>
          <p className="text-muted-foreground text-sm md:text-base">
            {t('auth.mission')}
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Error Summary */}
          <FormErrorSummary
            errors={errors}
            onFieldClick={(fieldName) => {
              const field = document.getElementById(fieldName);
              if (field) field.focus();
            }}
          />

          {/* Role Selector */}
          <fieldset className="bg-white rounded-2xl p-4 shadow-sm border border-border">
            <legend className="block text-sm font-medium text-foreground mb-3">
              Rôle / Role / دور
            </legend>
            <div className="flex gap-3" role="group">
              <button
                type="button"
                onClick={() => setRole('volunteer')}
                className={`flex-1 py-2 px-3 rounded-xl font-medium transition-all text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  role === 'volunteer'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-border'
                }`}
                aria-pressed={role === 'volunteer'}
              >
                Volunteer
              </button>
              <button
                type="button"
                onClick={() => setRole('administrator')}
                className={`flex-1 py-2 px-3 rounded-xl font-medium transition-all text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  role === 'administrator'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-border'
                }`}
                aria-pressed={role === 'administrator'}
              >
                Admin
              </button>
            </div>
          </fieldset>

          {/* Username Input with Voice Controls */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-border">
            <AccessibleInputEnhanced
              id="username"
              label={t('auth.username')}
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={t('auth.username')}
              error={errors.username}
              required
              language="ar-TN"
              className="bg-muted border-0 rounded-xl text-base"
            />
          </div>

          {/* Password Input with Voice Controls (speaker reads label+error only, mic can dictate) */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-border">
            <AccessibleInputEnhanced
              id="password"
              label={t('auth.password')}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('auth.password')}
              error={errors.password}
              required
              language="ar-TN"
              hideVoiceControls={false}
              className="bg-muted border-0 rounded-xl text-base"
            />
          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-5 h-5 rounded-lg accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label="Se souvenir de moi"
            />
            <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
              {t('auth.rememberMe')}
            </label>
          </div>

          {/* Login Button */}
          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-xl text-lg h-auto"
          >
            {t('auth.loginButton')}
          </Button>

          {/* Forgot Password Link */}
          <div className="text-center">
            <button
              type="button"
              className="text-sm text-primary hover:underline font-medium"
            >
              {t('auth.forgotPassword')}
            </button>
          </div>
        </form>

        {/* Demo Hint */}
        <div className="mt-8 p-4 bg-card rounded-2xl border border-border shadow-sm animate-login-fade-in-delayed">
          <p className="text-xs text-muted-foreground text-center">
            Demo: Use any username & password with role selector
          </p>
        </div>
      </div>
    </div>
  );
}
