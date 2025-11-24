
import ScrollToTop from "@/components/shared/scroll-to-top";

export default function AssessmentLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
        <ScrollToTop />
        {children}
    </>
  );
}
