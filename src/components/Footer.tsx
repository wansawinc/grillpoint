import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="glass border-t border-white/10 pt-16 pb-8 mt-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-4">
              Grill Point
            </h3>
            <p className="text-neutral-400 leading-relaxed max-w-sm mb-6">
              Serving the best organic and freshly prepared meals. Delicious pizza, momos, fries, and awesome chickens.
            </p>
            <div className="space-y-3 text-neutral-300">
              <div className="flex items-center gap-3">
                <MapPin className="text-orange-500" size={18} />
                <span>Tarathpora, Ramhall, Kupwara 193224 IN</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-orange-500" size={18} />
                <span>+91 6005520393</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-orange-500" size={18} />
                <span>grillpoint@wansaw.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Explore</h4>
            <ul className="space-y-4 text-neutral-400">
              <li><Link href="/" className="hover:text-orange-400 transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-orange-400 transition-colors">Our Menu</Link></li>
              <li><Link href="/contact" className="hover:text-orange-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Legal</h4>
            <ul className="space-y-4 text-neutral-400">
              <li><Link href="/terms" className="hover:text-orange-400 transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-orange-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/refunds" className="hover:text-orange-400 transition-colors">Refund Policy</Link></li>
              <li><Link href="/data-protection" className="hover:text-orange-400 transition-colors">Data Protection</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-neutral-500 text-sm">
          &copy; {new Date().getFullYear()} Grill Point Cafe. All rights reserved. <br/>
          Designed for modern tastes.
        </div>
      </div>
    </footer>
  );
}