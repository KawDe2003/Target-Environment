import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import { SITE_CONFIG, SERVICES } from "@/lib/config";

export default function Footer() {
  const cleanWa = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello Target Environmental Services, I would like to inquire about your cleaning services."
  )}`;

  return (
    <footer className="bg-teal text-white border-t border-teal-dark">
      <div className="container-x py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Summary */}
          <div className="space-y-3">
            <h2 className="font-heading font-bold text-lg text-white">
              {SITE_CONFIG.name}
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Established in {SITE_CONFIG.establishedYear}. {SITE_CONFIG.vision} Backed by 550+ permanent, police-vetted staff across Greater Colombo.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-gold mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Packages &amp; Scope</Link></li>
              <li><Link href="/clients" className="hover:text-white transition-colors">Clients</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact &amp; Quote</Link></li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-gold mb-4">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-gold mb-4">
              Head Office
            </h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-1.5">
                  <a href={`tel:${SITE_CONFIG.contact.phoneRaw}`} className="hover:text-white">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                  <span className="text-white/40">/</span>
                  <a href={`tel:${SITE_CONFIG.contact.phoneSecondaryRaw}`} className="hover:text-white">
                    011 436 1615
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white">
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/30">|</span>
            <Link href="/contact#quote" className="text-gold hover:underline font-semibold">
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
