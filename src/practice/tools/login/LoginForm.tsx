import { useState, type SyntheticEvent } from 'react'

import { Button } from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'
import { mockLogin, type MockLoginUser } from './mockLogin'
import {
  getLoginFieldErrors,
  loginSchema,
  type LoginFieldErrors,
  type LoginFormValues,
} from './loginSchema'

export interface LoginFormProps {
  /** Override handler untuk demo/test. Default memakai mockup lokal. */
  onLogin?: (values: LoginFormValues) => Promise<MockLoginUser>
}

const initialValues: LoginFormValues = {
  email: '',
  password: '',
  rememberMe: false,
}

const LoginForm = ({ onLogin = mockLogin }: LoginFormProps) => {
  const [values, setValues] = useState<LoginFormValues>(initialValues)
  const [errors, setErrors] = useState<LoginFieldErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof LoginFormValues, boolean>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [user, setUser] = useState<MockLoginUser | null>(null)

  const validate = (nextValues: LoginFormValues, onlyTouched: boolean): LoginFieldErrors => {
    const result = loginSchema.safeParse(nextValues)

    if (result.success) {
      return {}
    }

    const allErrors = getLoginFieldErrors(result.error)

    if (!onlyTouched) {
      return allErrors
    }

    return Object.fromEntries(
      Object.entries(allErrors).filter(([field]) => touched[field as keyof LoginFormValues])
    ) as LoginFieldErrors
  }

  const updateField = <K extends keyof LoginFormValues>(
    field: K,
    value: LoginFormValues[K]
  ) => {
    const nextValues = { ...values, [field]: value }
    setValues(nextValues)
    setFormError(null)

    if (touched[field]) {
      setErrors(validate(nextValues, true))
    }
  }

  const markTouched = (field: keyof LoginFormValues) => {
    const nextTouched = { ...touched, [field]: true }
    setTouched(nextTouched)

    const result = loginSchema.safeParse(values)
    const allErrors = result.success ? {} : getLoginFieldErrors(result.error)
    const fieldError = allErrors[field]

    setErrors((current) => {
      const next = { ...current }
      if (fieldError) {
        next[field] = fieldError
      } else {
        delete next[field]
      }
      return next
    })
  }

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()

    const result = loginSchema.safeParse(values)

    if (!result.success) {
      setErrors(getLoginFieldErrors(result.error))
      setTouched({ email: true, password: true, rememberMe: true })
      setFormError('Periksa kembali data login kamu')
      return
    }

    setIsSubmitting(true)
    setFormError(null)

    try {
      const loggedInUser = await onLogin(result.data)
      setUser(loggedInUser)
      setValues(initialValues)
      setTouched({})
      setErrors({})
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Login gagal, coba lagi')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Login form" className="space-y-4">
      <Input
        id="login-email"
        label="Email"
        type="email"
        name="email"
        placeholder="nama@email.com"
        autoComplete="email"
        required
        value={values.email}
        error={errors.email}
        onChange={(event) => updateField('email', event.target.value)}
        onBlur={() => markTouched('email')}
      />

      <Input
        id="login-password"
        label="Password"
        type="password"
        name="password"
        placeholder="Minimal 8 karakter"
        autoComplete="current-password"
        hint="Minimal 8 karakter, mengandung huruf dan angka"
        required
        value={values.password}
        error={errors.password}
        onChange={(event) => updateField('password', event.target.value)}
        onBlur={() => markTouched('password')}
      />

      <div className="flex items-center gap-2">
        <input
          id="login-remember-me"
          type="checkbox"
          name="rememberMe"
          checked={values.rememberMe}
          onChange={(event) => updateField('rememberMe', event.target.checked)}
          onBlur={() => markTouched('rememberMe')}
          className="h-4 w-4 cursor-pointer rounded border-surface-300 accent-brand-600"
        />
        <label htmlFor="login-remember-me" className="text-body-sm text-surface-700 select-none">
          Ingat saya
        </label>
      </div>

      {formError && (
        <p role="alert" className="text-body-sm text-danger-600">
          {formError}
        </p>
      )}

      {user && (
        <p role="status" className="text-body-sm text-success-600">
          Login berhasil. Selamat datang, {user.name}!
        </p>
      )}

      <Button type="submit" fullWidth loading={isSubmitting} disabled={isSubmitting}>
        {isSubmitting ? 'Memproses...' : 'Masuk'}
      </Button>
    </form>
  )
}

export default LoginForm
