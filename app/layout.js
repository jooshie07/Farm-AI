import "./globals.css";

export const metadata = {
  title: "Field Advisory — AI Crop Health & Weather Guidance",
  description:
    "AI-powered crop disease diagnosis and weather-aware treatment timing for farmers in Telangana and Andhra Pradesh.",
  keywords: ["crop disease", "agriculture", "farmer advisory", "Telugu", "Telangana", "Andhra Pradesh"],
  openGraph: {
    title: "Field Advisory",
    description: "AI-powered crop health & weather guidance for farmers",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2D6A4F",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts — Inter */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Leaflet CSS — loaded here to keep it SSR-safe */}
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className="min-h-screen bg-canvas">{children}</body>
    </html>
  );
}
