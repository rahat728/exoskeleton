import { withBasePath } from "@/lib/basePath";

export const metadata = {
  title: "Conference Paper (PDF) | Hand Exoskeleton",
  description:
    "IEEE-style conference paper PDF of the active flex-sensor hand exoskeleton.",
};

const pdfPath = withBasePath("/docs/conference-paper.pdf");

export default function PaperPage() {
  return (
    <div className="pdf-viewer-wrap">
      <iframe
        className="pdf-viewer"
        title="Active Flex Sensor-Based Assistive Hand Exoskeleton for Stroke Rehabilitation - Conference Paper PDF"
        src={`${pdfPath}#toolbar=0&navpanes=0&view=FitH`}
      />
      <a className="pdf-download" href={pdfPath} download="conference-paper.pdf">
        Download PDF
      </a>
    </div>
  );
}
