import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Flex-Sensor Hand Exoskeleton | Stroke Rehabilitation",
  description:
    "A low-cost, flex-sensor-driven hand exoskeleton for post-stroke rehabilitation — ESP32, MG90S servos, 3D-printed linkage, ROS 2 / RViz. Group 05, MTE 4108, KUET.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
