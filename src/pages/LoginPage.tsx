import LoginForm from '../practice/tools/login/LoginForm'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import { Link } from 'react-router'

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-surface-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Card variant="elevated" padding="lg">
          <CardHeader>
            <CardTitle size="xl">Masuk</CardTitle>
            <CardDescription>
              Form login dengan validasi Zod. Data hanya diproses mockup lokal (demo).
            </CardDescription>
          </CardHeader>

          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-brand-600 hover:text-brand-700 text-body-sm font-medium"
          >
            Kembali ke Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
