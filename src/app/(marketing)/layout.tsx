import { AuthProvider } from '@/lib/auth';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
        <div className="min-h-screen flex flex-col">{children}</div>
    </AuthProvider>
  );
}
