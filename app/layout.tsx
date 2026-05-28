import BottomNav from "@/components/global/BottomNav";
import MiniAudioPlayer from "@/components/global/MiniAudioPlayer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}

        {/* GLOBAL AUDIO UI */}
        <MiniAudioPlayer />
        
        {/* GLOBAL NAVIGATION */}
        <BottomNav />
      </body>
    </html>
  );
}