import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Browser title and search description for each page. Others use the home page entry.
const PAGES = {
  "/": {
    title: "iTowers Exente — Official Resident Community Portal | Electronic City, Bengaluru",
    desc: "Official community portal for Kolte-Patil iTowers Exente residents. 438 homes, 18 amenities, rooftop pool, gym, library. Konappana Agrahara, Electronic City, Bengaluru.",
  },
  "/about": {
    title: "About iTowers Exente — Premium Gated Community, Electronic City",
    desc: "Learn about Kolte-Patil iTowers Exente — 438 homes across 5 towers on 4 acres in Konappana Agrahara, Electronic City, Bengaluru. 10 min from Infosys, TCS and GE.",
  },
  "/amenities": {
    title: "Amenities — iTowers Exente | 18 World-Class Facilities",
    desc: "Explore 18 amenities at iTowers Exente: rooftop infinity pool, gym, Aristotle Digital Library, clubhouse, tennis & basketball courts, kids play zone, jogging track and more.",
  },
  "/community": {
    title: "Community — iTowers Exente | Events & Announcements",
    desc: "Stay updated with the latest events, society announcements and community news from iTowers Exente, Electronic City, Bengaluru.",
  },
  "/visitors": {
    title: "Visitor Information — iTowers Exente | Gate Pass & Parking",
    desc: "Everything visitors need to know before arriving at iTowers Exente — security gate pass, parking, navigating the towers, and visiting hours.",
  },
  "/residents": {
    title: "Residents Portal — iTowers Exente | SOPs & Resources",
    desc: "Resident resources for iTowers Exente homeowners and tenants — society financials, move-in SOPs, policies, FM contacts and community guidelines.",
  },
  "/policies": {
    title: "Community Policies — iTowers Exente | Rules & Guidelines",
    desc: "Community policies at iTowers Exente covering move-in/move-out, pets, waste segregation, flat leakages and common area etiquette.",
  },
  "/contact": {
    title: "Contact — iTowers Exente | Management Office",
    desc: "Contact the iTowers Exente management office — email iaoa@itowersexente.com or use the contact form. Located in Konappana Agrahara, Electronic City, Bengaluru.",
  },
  "/library": {
    title: "Aristotle Digital Library — iTowers Exente | 5000+ Books",
    desc: "The Aristotle Digital Library at iTowers Exente offers 5,000+ titles, newspapers and a quiet reading lounge for all residents.",
  },
};

export const PageMeta = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/";
    const page = PAGES[path] || PAGES["/"];
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.desc);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `https://itowersexente.com${path}`);
  }, [pathname]);
  return null;
};
