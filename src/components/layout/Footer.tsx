'use client';

import React from 'react';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { ChefHat, MapPin, Phone, Mail, Clock, Heart } from 'lucide-react';

interface FooterData {
  company: Array<{ label: string; route: string }>;
  legal: Array<{ label: string; route: string }>;
  social: Array<{ platform: string; url: string; icon: string }>;
}

interface FooterProps {
  footerData?: FooterData;
}

export default function Footer({ footerData }: FooterProps) {
  const navigate = useSmartNavigation();

  // Default data structure matching the requirements
  const defaultFooterData: FooterData = {
    company: [
      { label: 'About Us', route: '/about' },
      { label: 'Contact', route: '/contact' },
    ],
    legal: [
      { label: 'Privacy Policy', route: '/privacy' },
      { label: 'Terms of Service', route: '/terms' },
    ],
    social: [
      { platform: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
      { platform: 'Facebook', url: 'https://facebook.com', icon: 'facebook' },
      { platform: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
    ],
  };

  const data = footerData || defaultFooterData;

  const handleSocialClick = (url: string) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const getSocialIcon = (iconName: string) => {
    const iconMap: Record<string, string> = {
      instagram: '📷',
      facebook: '📘',
      twitter: '🐦',
    };
    return iconMap[iconName] || '🔗';
  };

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3 group">
              <div className="relative">
                <ChefHat className="h-8 w-8 text-primary transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">
                  <span data-editable="restaurantName">Bella Vista</span>
                </h3>
                <p className="text-sm text-muted-foreground">
                  <span data-editable="tagline">Authentic Italian Cuisine</span>
                </p>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed max-w-md">
              <span data-editable="description">
                Experience the finest Italian dining with fresh ingredients, traditional recipes,
                and a warm atmosphere that brings families together.
              </span>
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                <MapPin className="h-4 w-4 text-primary" />
                <span data-editable="address">123 Culinary Street, Food District, FC 12345</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                <Phone className="h-4 w-4 text-primary" />
                <span data-editable="phone">(555) 123-FOOD</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                <Mail className="h-4 w-4 text-primary" />
                <span data-editable="email">hello@bellavista.com</span>
              </div>
            </div>
          </div>

          {/* Hours Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-primary" />
              <h4 className="text-lg font-semibold text-foreground">
                <span data-editable="hoursTitle">Opening Hours</span>
              </h4>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Monday - Thursday</span>
                <span className="text-foreground font-medium" data-editable="weekdayHours">
                  5:00 PM - 10:00 PM
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Friday - Saturday</span>
                <span className="text-foreground font-medium" data-editable="weekendHours">
                  5:00 PM - 11:00 PM
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sunday</span>
                <span className="text-foreground font-medium" data-editable="sundayHours">
                  4:00 PM - 9:00 PM
                </span>
              </div>
            </div>
          </div>

          {/* Links Section */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <div className="space-y-4">
              {/* Company Links */}
              <div className="space-y-2">
                <h5 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  Company
                </h5>
                <div className="space-y-1">
                  {data.company.map((item, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(item.route)}
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-primary hover:bg-transparent justify-start font-normal"
                    >
                      {item.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Legal Links */}
              <div className="space-y-2">
                <h5 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  Legal
                </h5>
                <div className="space-y-1">
                  {data.legal.map((item, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(item.route)}
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-primary hover:bg-transparent justify-start font-normal"
                    >
                      {item.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 p-8 bg-muted/30 rounded-2xl border border-border/50">
          <div className="text-center space-y-4">
            <h4 className="text-xl font-semibold text-foreground">
              <span data-editable="newsletterTitle">Stay Updated</span>
            </h4>
            <p className="text-muted-foreground max-w-md mx-auto">
              <span data-editable="newsletterDescription">
                Get the latest updates on our seasonal menu, special events, and exclusive offers.
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
              />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-6">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-border/50" />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Copyright */}
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>© 2024</span>
            <span data-editable="copyrightName">Bella Vista Restaurant</span>
            <span>• Made with</span>
            <Heart className="h-4 w-4 text-red-500 fill-current animate-pulse" />
            <span>for food lovers</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">Follow us:</span>
            <div className="flex space-x-3">
              {data.social.map((social, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSocialClick(social.url)}
                  className="h-10 w-10 p-0 rounded-full bg-muted/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
                  aria-label={`Follow us on ${social.platform}`}
                >
                  <span className="text-lg">{getSocialIcon(social.icon)}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
