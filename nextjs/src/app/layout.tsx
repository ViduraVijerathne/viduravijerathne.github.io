import type { Metadata } from "next";
import { engineering, experiments, github, industrial, recent } from "./projectData";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

const url = "https://viduravijerathne.tech/";
const name = "Vidura Vijerathne";
const title = "Vidura Vijerathne | Software Developer & Robotics Projects";
const description = "Vidura Vijerathne is a software developer and Mechanical Engineering Technology undergraduate at Uva Wellassa University, Sri Lanka. Explore his robotics and software projects.";
const image = { url: url + "images/hero.webp", width: 1672, height: 941, alt: name };

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name, url }],
  alternates: { canonical: url },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: { type: "website", siteName: name, url, title, description, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const person = { "@id": url + "#vidura" };
const profile = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": url + "#profile",
      url, name: title, description, mainEntity: person, inLanguage: "en",
      hasPart: [...engineering, ...industrial, ...recent, ...experiments].map(project => ({
        "@type": "CreativeWork",
        "@id": url + "#" + project.id,
        name: project.title,
        description: project.description,
        image: url + "images/projects/" + project.images[0][0],
        creator: person,
        ...(project.repo && { url: github + "/" + project.repo }),
      })),
    },
    {
      "@type": "Person", ...person,
      name, url, image: image.url,
      givenName: "Vidura", familyName: "Vijerathne",
      jobTitle: "Software Developer",
      affiliation: { "@type": "CollegeOrUniversity", name: "Uva Wellassa University" },
      knowsAbout: ["Mechanical Engineering Technology", "Robotics", "Embedded Systems", "Software Engineering"],
      sameAs: [github],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }}
        />
        {children}
      </body>
    </html>
  );
}
