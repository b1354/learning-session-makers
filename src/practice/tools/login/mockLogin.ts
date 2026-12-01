import type { LoginFormValues } from './loginSchema'

export interface MockLoginUser {
  email: string
  name: string
  token: string
}

export interface MockLoginOptions {
  delayMs?: number
}

const delay = (ms: number): Promise<void> => {
  const { promise, resolve } = Promise.withResolvers<void>()
  setTimeout(resolve, ms)
  return promise
}

/**
 * Mockup autentikasi — HANYA untuk demo dan unit test.
 * Tidak ada request ke backend; tidak pernah dipakai untuk autentikasi nyata.
 */
export const mockLogin = async (
  values: LoginFormValues,
  { delayMs = 250 }: MockLoginOptions = {}
): Promise<MockLoginUser> => {
  await delay(delayMs)

  return {
    email: values.email,
    name: values.email.split('@')[0],
    token: `mock-token-${values.email}`,
  }
}
