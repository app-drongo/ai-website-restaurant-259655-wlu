'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Menu, X, ChefHat } from 'lucide-react';

export default function Navigation() {
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const navigationItems = [
    { label: 'Home', route: '/' },
    { label: 'Restaurant Menu', route: '/' },
  ];

  const handleNavClick = (route: string) => {
    navigate(route);
    setIsOpen(false);
  };

  return (
    <section id="navigation" className="fixed top-0 left-0 right-0 z-50">
      <nav
        className={`
          transition-all duration-500 ease-in-out
          ${
            isScrolled
              ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-lg'
              : 'bg-transparent'
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => handleNavClick('/')}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-300" />
                <div className="relative bg-primary text-primary-foreground p-2 rounded-full group-hover:scale-110 transition-transform duration-300">
                  <ChefHat className="h-6 w-6" />
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl lg:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  <span data-editable="restaurantName">Saveur</span>
                </h1>
                <p className="text-xs text-muted-foreground -mt-1">
                  <span data-editable="restaurantTagline">Fine Dining</span>
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => handleNavClick(item.route)}
                  className="
                    relative px-6 py-2 text-foreground hover:text-primary
                    hover:bg-accent/50 transition-all duration-300
                    group overflow-hidden
                  "
                >
                  <span className="relative z-10 font-medium">
                    <span data-editable={`navItem${index + 1}`}>{item.label}</span>
                  </span>
                  <div
                    className="
                    absolute bottom-0 left-0 w-0 h-0.5 bg-primary
                    group-hover:w-full transition-all duration-300
                  "
                  />
                </Button>
              ))}

              {/* CTA Button */}
              <Button
                onClick={() => handleNavClick('/')}
                className="
                  ml-4 bg-primary text-primary-foreground
                  hover:bg-primary/90 hover:scale-105
                  transition-all duration-300 shadow-lg
                  hover:shadow-primary/25 hover:shadow-xl
                "
              >
                <span data-editable="ctaButton">Reserve Table</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-foreground hover:text-primary hover:bg-accent/50"
            >
              <div className="relative w-6 h-6">
                <Menu
                  className={`
                    absolute inset-0 transition-all duration-300
                    ${isOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}
                  `}
                />
                <X
                  className={`
                    absolute inset-0 transition-all duration-300
                    ${isOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}
                  `}
                />
              </div>
            </Button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`
              md:hidden overflow-hidden transition-all duration-500 ease-in-out
              ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
            `}
          >
            <div className="py-4 space-y-2 border-t border-border/50">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => handleNavClick(item.route)}
                  className="
                    w-full justify-start text-left px-4 py-3
                    text-foreground hover:text-primary hover:bg-accent/50
                    transition-all duration-300
                  "
                >
                  <span data-editable={`mobileNavItem${index + 1}`}>{item.label}</span>
                </Button>
              ))}

              <div className="pt-2 px-4">
                <Button
                  onClick={() => handleNavClick('/')}
                  className="
                    w-full bg-primary text-primary-foreground
                    hover:bg-primary/90 transition-all duration-300
                    shadow-lg hover:shadow-primary/25
                  "
                >
                  <span data-editable="mobileCta">Reserve Table</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
