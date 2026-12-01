import { z } from 'zod'

/**
 * Skema validasi form login.
 * - email: wajib diisi, di-trim, lalu dicek formatnya.
 * - password: minimal 8 karakter, mengandung huruf dan angka.
 * - rememberMe: checkbox, selalu boolean.
 */
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email wajib diisi')
    .pipe(z.email('Format email tidak valid')),
  password: z.string().superRefine((value, ctx) => {
    if (value.length === 0) {
      ctx.addIssue({ code: 'custom', message: 'Password wajib diisi' })
      return
    }
    if (value.length < 8) {
      ctx.addIssue({ code: 'custom', message: 'Password minimal 8 karakter' })
      return
    }
    if (!/[A-Za-z]/.test(value)) {
      ctx.addIssue({ code: 'custom', message: 'Password harus mengandung huruf' })
      return
    }
    if (!/\d/.test(value)) {
      ctx.addIssue({ code: 'custom', message: 'Password harus mengandung angka' })
    }
  }),
  rememberMe: z.boolean(),
})

export type LoginFormValues = z.infer<typeof loginSchema>

export type LoginFieldErrors = Partial<Record<keyof LoginFormValues, string>>

/**
 * Ambil pesan error pertama per field dari ZodError, supaya satu field
 * hanya menampilkan satu pesan.
 */
export const getLoginFieldErrors = (error: z.ZodError): LoginFieldErrors => {
  const fieldErrors: LoginFieldErrors = {}

  for (const issue of error.issues) {
    const field = issue.path[0]

    if (
      typeof field === 'string' &&
      field in loginSchema.shape &&
      !(field in fieldErrors)
    ) {
      fieldErrors[field as keyof LoginFormValues] = issue.message
    }
  }

  return fieldErrors
}
