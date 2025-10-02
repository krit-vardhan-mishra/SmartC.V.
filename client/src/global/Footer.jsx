// src/global/Footer.jsx

import { ArrowRight} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { SiLinkedin } from "react-icons/si";
import { SiInstagram } from "react-icons/si";


const Footer = () => {
  return (
    <div className="w-full">
      {/* Blue CTA Section */}
      <section className="py-20 bg-blue-600 text-center">
        <h2 className="font-bold text-4xl text-white mb-6">
          Ready to Start Your Success Story?
        </h2>
        <p className="text-blue-100 mb-10 max-w-3xl mx-auto text-lg">
          Join thousands of job seekers who have transformed their careers with our AI-powered resume builder
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center py-4 px-10 text-lg font-medium text-blue-600 bg-white rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-blue-300 transition-colors"
          >
            Get Started Now - It's Free
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
          <a
            href="/features"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center py-4 px-10 text-lg font-medium text-white border-2 border-white rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
          >
            Learn More About Features
          </a>
        </div>
      </section>

      {/* Footer Links & Social Media */}
      <section className="bg-gray-900 text-gray-200 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left">
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="/pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="/blog" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="/docs" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="/help" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="/faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="/guides" className="hover:text-white transition-colors">Guides</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-semibold text-white mb-4">Community</h4>
            <ul className="space-y-2">
              <li><a href="/forums" className="hover:text-white transition-colors">Forums</a></li>
              <li><a href="/events" className="hover:text-white transition-colors">Events</a></li>
              <li><a href="/contributors" className="hover:text-white transition-colors">Contributors</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold text-white mb-4">Connect with us 🌐</h4>
            <div className="flex flex-col gap-4">
              <a href="https://github.com/krit-vardhan-mishra/SmartC.V." target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                <SiGithub size={20} /> GitHub
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                <SiLinkedin size={20} /> LinkedIn
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                Twitter
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                <SiInstagram size={20} /> Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Footer */}
      <footer className="bg-gray-800 text-gray-400 py-6 px-4">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto text-center md:text-left gap-2">
          <p>
            Made with ❤️ for GirlScript Summer of Code • Open Source Project
          </p>
          <p>© {new Date().getFullYear()} Smart Resume Builder. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
