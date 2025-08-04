import Link from "next/link"
import { Sun, PenTool, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container px-4 md:px-6 py-16">
        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2 sm:space-x-3">
              <div className="relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sun className="h-8 w-8 sm:h-10 text-orange-400" />
                </div>
                <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10">
                  <PenTool className="h-4 w-4 sm:h-5 sm:w-5 text-orange-800 z-10" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-base sm:text-lg font-bold">Basti Ki Pathshala</span>
                <span className="text-xs sm:text-sm text-gray-400 -mt-1">Foundation</span>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Dedicated to providing quality education and learning opportunities to underprivileged children and
              communities across India.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <Link
                  key={index}
                  href="#"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-600 transition-colors duration-300"
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/volunteer", label: "Volunteer" },
                { href: "/donate", label: "Donate" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-gray-400 hover:text-white transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Our Programs</h3>
            <div className="space-y-2">
              {[
                "Primary Education",
                "Adult Literacy",
                "Skill Development",
                "Teacher Training",
                "Community Outreach",
                "Digital Learning",
              ].map((program) => (
                <Link
                  key={program}
                  href="#"
                  className="block text-gray-400 hover:text-white transition-colors duration-300"
                >
                  {program}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-orange-400" />
                <span className="text-gray-400">info@bastikipathshala.org</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-orange-400" />
                <span className="text-gray-400">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-orange-400" />
                <span className="text-gray-400">New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center">
          <p className="text-gray-400 text-xs sm:text-sm">
            Copyright © {new Date().getFullYear()} - Basti Ki Pathshala Foundation
          </p>
        </div>
      </div>
    </footer>
  )
}
