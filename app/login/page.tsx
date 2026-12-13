'use client'

import { useState } from 'react'
import { useLocale } from '@/hooks/useLocale'
import { LoginForm, RegisterForm } from '@/components/public/AuthForm'

export default function LoginPage() {
  const { t } = useLocale()
  const [mode, setMode] = useState<'login' | 'register'>('login')

  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <main className="flex-grow py-10">
        <div className="mx-auto max-w-md px-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-ink">
              {mode === 'login' ? t('auth.loginTitle') : t('auth.registerTitle')}
            </h1>
            <p className="text-muted">{t('auth.loginSuccess')}</p>
          </div>
          {mode === 'login' ? (
            <LoginForm onRoleChange={() => setMode('register')} />
          ) : (
            <RegisterForm onRoleChange={() => setMode('login')} />
          )}
        </div>
      </main>
    </div>
  )
}
