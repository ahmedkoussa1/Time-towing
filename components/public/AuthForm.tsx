'use client'

import { useState } from 'react'
import { useLocale } from '@/hooks/useLocale'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'

interface AuthFormProps {
  onRoleChange?: (isRegister: boolean) => void
}

export function LoginForm({ onRoleChange }: AuthFormProps = {}) {
  const { t } = useLocale()
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    setError('')
    const form = e.currentTarget as HTMLFormElement
    const formData = new FormData(form)

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.get('email'),
          password: formData.get('password'),
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || t('auth.invalidCredentials'))
      setStatus('success')
      setTimeout(() => {
        const role = (json.user as { role?: string })?.role
        window.location.href = role === 'ADMIN' ? '/admin' : role === 'EMPLOYEE' ? '/employee' : '/'
      }, 600)
    } catch (err: any) {
      setStatus('error')
      setError(err.message || t('auth.invalidCredentials'))
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto py-10 px-6">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-ink">{t('auth.loginTitle')}</h2>
        <p className="text-muted">{t('auth.loginSuccess')}</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted">{t('auth.emailLabel')}</label>
          <Input label={t('auth.emailLabel')} name="email" type="email" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted">{t('auth.passwordLabel')}</label>
          <Input label={t('auth.passwordLabel')} name="password" type="password" required />
        </div>
        <div className="flex items-center justify-between">
          <label className="text-xs text-muted cursor-pointer">{t('auth.forgotPassword')}</label>
        </div>
        <Button type="submit" disabled={status === 'submitting'} className="w-full py-3">
          {status === 'submitting' ? t('common.send') : t('auth.loginButton')}
        </Button>
        {error && (
          <div className="text-xs text-destructive text-center bg-destructive/5 p-2 rounded">
            {error}
          </div>
        )}
      </form>
      <p className="mt-6 text-xs text-muted text-center">
        {t('auth.noAccount')} <button onClick={() => onRoleChange?.(false)} className="text-primary underline hover:text-primary-dark">{t('auth.registerButton')}</button>
      </p>
    </Card>
  )
}

export function RegisterForm({ onRoleChange }: AuthFormProps = {}) {
  const { t } = useLocale()
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    setError('')
    const form = e.currentTarget as HTMLFormElement
    const formData = new FormData(form)

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.get('email'),
          password: formData.get('password'),
          fullName: formData.get('fullName'),
          phone: formData.get('phone'),
          role: formData.get('role'),
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || t('common.submitError'))
      setStatus('success')
    } catch (err: any) {
      setStatus('error')
      setError(err.message || t('common.submitError'))
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto py-10 px-6">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-ink">{t('auth.registerTitle')}</h2>
        <p className="text-muted">{t('auth.registerSuccess')}</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted">{t('auth.fullNameLabel')}</label>
          <Input label={t('auth.fullNameLabel')} name="fullName" type="text" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted">{t('auth.emailLabel')}</label>
          <Input label={t('auth.emailLabel')} name="email" type="email" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted">{t('auth.phoneLabel')}</label>
          <Input label={t('auth.phoneLabel')} name="phone" type="tel" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted">{t('auth.passwordLabel')}</label>
          <Input label={t('auth.passwordLabel')} name="password" type="password" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted">{t('auth.confirmPasswordLabel')}</label>
          <Input label={t('auth.confirmPasswordLabel')} name="confirmPassword" type="password" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted block">{t('auth.roleLabel')}</label>
          <select name="role" className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <option value="CUSTOMER">{t('auth.roleCustomer')}</option>
            <option value="EMPLOYEE">{t('auth.roleEmployee')}</option>
          </select>
        </div>
        <Button type="submit" disabled={status === 'submitting'} className="w-full py-3">
          {status === 'submitting' ? t('common.send') : t('auth.registerButton')}
        </Button>
        {error && (
          <div className="text-xs text-destructive text-center bg-destructive/5 p-2 rounded">
            {error}
          </div>
        )}
      </form>
      <p className="mt-6 text-xs text-muted text-center">
        {t('auth.hasAccount')} <button onClick={() => onRoleChange?.(false)} className="text-primary underline hover:text-primary-dark">{t('auth.loginButton')}</button>
      </p>
    </Card>
  )
}
