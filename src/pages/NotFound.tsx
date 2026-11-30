import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export function NotFound() {
  return (
    <div className="min-h-screen bg-surface-50 text-surface-900 flex items-center justify-center p-4">
      <Card variant="elevated" padding="xl" className="w-full max-w-md text-center animate-fade-in">
        <div className="mx-auto mb-6 h-20 w-20 rounded-2xl bg-brand-100 flex items-center justify-center">
          <span className="text-4xl font-bold text-brand-600">404</span>
        </div>
        <h1 className="text-heading-xl text-surface-900 mb-3">Halaman Tidak Ditemukan</h1>
        <p className="text-body-lg text-surface-600 mb-8">
          Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.
        </p>
        <Button variant="primary" fullWidth onClick={() => window.location.href = '/'}>
          Kembali ke Beranda
        </Button>
      </Card>
    </div>
  );
}

export default NotFound;