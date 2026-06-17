import CorporateSite from "@/components/corporate-site";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "TRUTH SOLUTIONS PRIVATE LIMITED",
    image: "https://truthsolutions.in/images/company-logo.avif",
    url: "https://truthsolutions.in",
    telephone: "+919555188000",
    email: "truthsolutions@gmail.com",
    areaServed: "India",
    founder: "Shivom Sisodia",
    description:
      "Security and surveillance services provider offering trained guards, CCTV monitoring, drone surveillance, access control, and emergency response teams across India.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "466E/1 Sayad Wali Gali, Azad Pur Village",
      addressLocality: "Delhi",
      postalCode: "110033",
      addressCountry: "IN"
    },
    sameAs: []
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <CorporateSite />
    </>
  );
}
