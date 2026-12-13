'use client'

import { useEffect, useState } from 'react'
import { useLocale } from '@/hooks/useLocale'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

async function api(path: string, init?: RequestInit) {
  const res = await fetch(path, init)
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || 'API error')
  }
  return res.json()
}

export default function AdminEmployees() {
  const { t } = useLocale()
  const [employees, setEmployees] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: 'EMPLOYEE',
    password: '',
  })
  const [createError, setCreateError] = useState('')

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const data = await api('/api/admin/employees?limit=100')
        if (!cancelled) {
          setEmployees(data.employees ?? [])
          setLoading(false)
        }
      } catch {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const toggleActive = async (id: string, active: boolean) => {
    try {
      await api(`/api/admin/employees/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active }),
      })
      setEmployees(employees.map((emp) => (emp.id === id ? { ...emp, active } : emp)))
    } catch (err: any) {
      setError(err.message || t('error'))
    }
  }

  const removeEmployee = async (id: string) => {
    if (!window.confirm(t('employeesDeleted') ? 'Delete this employee?' : 'Delete?')) return
    try {
      await api(`/api/admin/employees/${id}`, { method: 'DELETE' })
      setEmployees(employees.filter((emp) => emp.id !== id))
    } catch (err: any) {
      setError(err.message || t('error'))
    }
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setCreateError('')
    try {
      await api('/api/admin/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await api('/api/admin/employees?limit=100')
      setEmployees(data.employees ?? [])
      setForm({ fullName: '', email: '', phone: '', role: 'EMPLOYEE', password: '' })
    } catch (err: any) {
      setCreateError(err.message || t('error'))
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">{t('employeesTitle')}</h1>
          <p className="text-muted">{t('employeesSubtitle')}</p>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4 text-xs text-destructive">
          {error}
        </div>
      )}

      <Card className="p-6 mb-4">
        <CardTitle className="text-sm font-semibold text-muted mb-4">{t('employeesCreateTitle')}</CardTitle>
        <form onSubmit={handleCreate} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="sm:col-span-2 lg:col-span-2 space-y-2">
            <label className="text-xs font-medium text-muted">{t('employeesCreateNameLabel')}</label>
            <Input
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">{t('employeesCreateEmailLabel')}</label>
            <Input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              type="email"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">{t('employeesCreatePhoneLabel')}</label>
            <Input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">{t('employeesCreatePasswordLabel')}</label>
            <Input
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              type="password"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">{t('tasksCreateStatusLabel')}</label>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="EMPLOYEE">{t('authRoleEmployee')}</option>
              <option value="ADMIN">{t('authRoleAdmin')}</option>
            </select>
          </div>
          <div className="sm:col-span-2 lg:col-span-2 flex items-end">
            <Button type="submit" className="w-full">{t('employeesCreateSubmit')}</Button>
          </div>
          {createError && (
            <div className="sm:col-span-2 lg:col-span-2 text-xs text-destructive">{createError}</div>
          )}
        </form>
      </Card>

      <div className="rounded-lg border border-line bg-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-line bg-card/50">
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('employeesTableName')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('employeesTableEmail')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('employeesTablePhone')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('employeesTableRole')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('employeesTableActive')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('quotesTableActions')}
              </th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-line">
            {employees.length ? (
              employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-card/50 transition">
                  <td className="px-4 py-3 text-ink">{emp.fullName}</td>
                  <td className="px-4 py-3 text-ink text-muted">{emp.email}</td>
                  <td className="px-4 py-3 text-ink text-muted">{emp.phone || '-'}</td>
                  <td className="px-4 py-3 text-ink text-muted">{emp.role}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleActive(emp.id, !emp.active)}
                      className={`rounded px-2 py-1 text-xs font-semibold transition ${
                        emp.active
                          ? 'bg-destructive/10 text-destructive border border-destructive/20'
                          : 'bg-success/10 text-success border border-success/20'
                      }`}
                    >
                      {emp.active ? t('employeesToggleActive') : t('employeesToggleActive')}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <Button variant="destructive" size="sm" onClick={() => removeEmployee(emp.id)}>
                      {t('delete')}
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted">
                  {t('employeesEmpty')}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
