import { describe, expect, test } from 'vitest'
import { ZodError } from 'zod'

import {
  getLoginFieldErrors,
  loginSchema,
  type LoginFormValues,
} from '../../practice/tools/login/loginSchema'

const validValues: LoginFormValues = {
  email: 'bayu@example.com',
  password: 'secret123',
  rememberMe: false,
}

const firstError = (values: Partial<LoginFormValues>, field: keyof LoginFormValues) => {
  const result = loginSchema.safeParse({ ...validValues, ...values })

  if (result.success) {
    return null
  }

  return getLoginFieldErrors(result.error)[field] ?? null
}

describe('loginSchema', () => {
  test('menerima data valid dan men-trim email', () => {
    const result = loginSchema.parse({ ...validValues, email: '  bayu@example.com  ' })

    expect(result.email).toBe('bayu@example.com')
    expect(result.password).toBe('secret123')
    expect(result.rememberMe).toBe(false)
  })

  test('email kosong ditolak', () => {
    expect(firstError({ email: '' }, 'email')).toBe('Email wajib diisi')
  })

  test('email berisi spasi saja ditolak', () => {
    expect(firstError({ email: '   ' }, 'email')).toBe('Email wajib diisi')
  })

  test('format email tidak valid ditolak', () => {
    expect(firstError({ email: 'bukan-email' }, 'email')).toBe('Format email tidak valid')
  })

  test('password kosong ditolak', () => {
    expect(firstError({ password: '' }, 'password')).toBe('Password wajib diisi')
  })

  test('password kurang dari 8 karakter ditolak', () => {
    expect(firstError({ password: 'abc123' }, 'password')).toBe(
      'Password minimal 8 karakter'
    )
  })

  test('password tanpa huruf ditolak', () => {
    expect(firstError({ password: '12345678' }, 'password')).toBe(
      'Password harus mengandung huruf'
    )
  })

  test('password tanpa angka ditolak', () => {
    expect(firstError({ password: 'abcdefgh' }, 'password')).toBe(
      'Password harus mengandung angka'
    )
  })

  test('rememberMe wajib boolean', () => {
    const result = loginSchema.safeParse({
      email: validValues.email,
      password: validValues.password,
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0]?.path).toEqual(['rememberMe'])
    }
  })
})

describe('getLoginFieldErrors', () => {
  test('mengambil satu pesan pertama per field', () => {
    const result = loginSchema.safeParse({
      email: 'x',
      password: '12345678',
      rememberMe: false,
    })

    expect(result.success).toBe(false)
    if (result.success) {
      return
    }

    expect(getLoginFieldErrors(result.error)).toEqual({
      email: 'Format email tidak valid',
      password: 'Password harus mengandung huruf',
    })
  })

  test('mengembalikan objek kosong bila tidak ada issue', () => {
    expect(getLoginFieldErrors(new ZodError([]))).toEqual({})
  })
})
