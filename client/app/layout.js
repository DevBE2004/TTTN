import Providers from "@/app/providers/providers";
import ToastProvider from "@/app/providers/toast-provider";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <div className="overflow-y-hidden">
          <ToastProvider />
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
