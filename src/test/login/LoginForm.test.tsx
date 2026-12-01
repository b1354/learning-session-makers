import { render, screen } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'

import LoginForm from '../../practice/tools/login/LoginForm'
import type { MockLoginUser } from '../../practice/tools/login/mockLogin'

const fillValidCredentials = async (user: UserEvent) => {
  await user.type(screen.getByLabelText(/^Email/), 'name@example.com')
  await user.type(screen.getByLabelText(/^Password/), 'secret123')
}

describe('LoginForm', () => {
  test('menampilkan error validasi saat submit form kosong', async () => {
    const user = userEvent.setup()
    const onLogin = vi.fn()

    render(<LoginForm onLogin={onLogin} />)

    await user.click(screen.getByRole('button', { name: 'Masuk' }))

    expect(await screen.findByText('Email wajib diisi')).toBeInTheDocument()
    expect(screen.getByText('Password wajib diisi')).toBeInTheDocument()
    expect(screen.getByText('Periksa kembali data login kamu')).toBeInTheDocument()
    expect(onLogin).not.toHaveBeenCalled()
  })

  test('memvalidasi format email saat field kehilangan fokus', async () => {
    const user = userEvent.setup()

    render(<LoginForm onLogin={vi.fn()} />)

    const emailInput = screen.getByLabelText(/^Email/)
    await user.type(emailInput, 'bukan-email')
    await user.tab()

    expect(await screen.findByText('Format email tidak valid')).toBeInTheDocument()
    expect(emailInput).toHaveAttribute('aria-invalid', 'true')
  })

  test('menampilkan error password saat kurang dari 8 karakter', async () => {
    const user = userEvent.setup()

    render(<LoginForm onLogin={vi.fn()} />)

    await user.type(screen.getByLabelText(/^Password/), 'abc1')
    await user.tab()

    expect(await screen.findByText('Password minimal 8 karakter')).toBeInTheDocument()
  })

  test('menghapus pesan error setelah input diperbaiki', async () => {
    const user = userEvent.setup()

    render(<LoginForm onLogin={vi.fn()} />)

    const emailInput = screen.getByLabelText(/^Email/)
    await user.type(emailInput, 'salah')
    await user.tab()
    expect(await screen.findByText('Format email tidak valid')).toBeInTheDocument()

    await user.clear(emailInput)
    await user.type(emailInput, 'bayu@example.com')

    expect(screen.queryByText('Format email tidak valid')).not.toBeInTheDocument()
  })

  test('mengirim data yang sudah divalidasi ke handler login', async () => {
    const user = userEvent.setup()
    const onLogin = vi.fn(
      async (values): Promise<MockLoginUser> => ({
        email: values.email,
        name: 'bayu',
        token: 'mock-token',
      })
    )

    render(<LoginForm onLogin={onLogin} />)

    await fillValidCredentials(user)
    await user.click(screen.getByLabelText('Ingat saya'))
    await user.click(screen.getByRole('button', { name: 'Masuk' }))

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Login berhasil. Selamat datang, bayu!'
    )
    expect(onLogin).toHaveBeenCalledTimes(1)
    expect(onLogin).toHaveBeenCalledWith({
      email: 'name@example.com',
      password: 'secret123',
      rememberMe: true,
    })
  })

  test('menampilkan pesan gagal saat handler login melempar error', async () => {
    const user = userEvent.setup()
    const onLogin = vi.fn(async () => {
      throw new Error('Email atau password salah')
    })

    render(<LoginForm onLogin={onLogin} />)

    await fillValidCredentials(user)
    await user.click(screen.getByRole('button', { name: 'Masuk' }))

    expect(await screen.findByText('Email atau password salah')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  test('tidak memanggil handler bila password tidak memenuhi aturan', async () => {
    const user = userEvent.setup()
    const onLogin = vi.fn()

    render(<LoginForm onLogin={onLogin} />)

    await user.type(screen.getByLabelText(/^Email/), 'name@example.com')
    await user.type(screen.getByLabelText(/^Password/), '12345678')
    await user.click(screen.getByRole('button', { name: 'Masuk' }))

    expect(await screen.findByText('Password harus mengandung huruf')).toBeInTheDocument()
    expect(onLogin).not.toHaveBeenCalled()
  })
})
