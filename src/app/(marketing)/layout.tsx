import { FirebaseClientProvider } from '@/firebase/client-provider';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FirebaseClientProvider>
      <div className="min-h-screen flex flex-col">{children}</div>
    </FirebaseClientProvider>
  );
}
