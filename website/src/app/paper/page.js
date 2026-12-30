import PdfViewer from "@/components/PdfViewer";
import { withBasePath } from "@/lib/basePath";

export const metadata = {
  title: "Conference Paper (PDF) | Hand Exoskeleton",
  description:
    "IEEE-style conference paper PDF of the active flex-sensor hand exoskeleton.",
};

export default function PaperPage() {
  return <PdfViewer pdfPath={withBasePath("/docs/conference-paper.pdf")} />;
}
