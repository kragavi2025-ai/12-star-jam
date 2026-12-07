import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TouchSparkles from "@/components/TouchSparkles";
import ScrollContrastArrow from "@/components/ScrollContrastArrow";
import FloatingActions from "@/components/FloatingActions";
import FloatingEnquiryDrawer from "@/components/FloatingEnquiryDrawer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen relative">
      {/* 60fps Interactive Touch & Tap Sparkle Bursts */}
      <TouchSparkles />

      {/* Floating Call & WhatsApp Quick Actions */}
      <FloatingActions />

      <Header />
      <main className="flex-grow pt-20 sm:pt-24 relative">
        {/* Scroll-Controlled Paper Plane Flight Path */}
        <ScrollContrastArrow />
        {children}
      </main>
      <Footer />
      <FloatingEnquiryDrawer />
    </div>
  );
}

