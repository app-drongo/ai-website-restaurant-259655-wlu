'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { ChefHat, Star, Clock, MapPin } from 'lucide-react';

export default function Hero() {
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    '/api/placeholder/1920/1080', // Fine dining dish
    '/api/placeholder/1920/1080', // Restaurant interior
    '/api/placeholder/1920/1080', // Chef preparing food
  ];

  useEffect(() => {
    setIsVisible(true);

    // Auto-rotate background images
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-30' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 opacity-20 animate-bounce">
        <ChefHat className="w-16 h-16 text-primary" />
      </div>
      <div className="absolute bottom-32 right-16 opacity-20 animate-pulse">
        <Star className="w-12 h-12 text-accent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          {/* Restaurant Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-6 py-2 mb-8 backdrop-blur-sm">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="text-sm font-medium text-primary">
              <span data-editable="badge">Michelin Recommended</span>
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-foreground mb-6 leading-tight">
            <span
              data-editable="title"
              className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent"
            >
              Culinary
            </span>
            <br />
            <span data-editable="subtitle" className="text-primary">
              Excellence
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
            <span data-editable="description">
              Experience the finest flavors crafted with passion, where every dish tells a story of
              culinary artistry and exceptional ingredients.
            </span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              onClick={scrollToMenu}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <span data-editable="cta-primary">View Our Menu</span>
            </Button>
            <Button
              onClick={() => navigate('/reservations')}
              variant="outline"
              size="lg"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
            >
              <span data-editable="cta-secondary">Make Reservation</span>
            </Button>
          </div>

          {/* Restaurant Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-6 hover:bg-card/90 transition-all duration-300 transform hover:scale-105">
              <Clock className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-card-foreground mb-2">
                <span data-editable="hours-title">Opening Hours</span>
              </h3>
              <p className="text-sm text-muted-foreground">
                <span data-editable="hours">Tue-Sun: 5:30 PM - 11:00 PM</span>
              </p>
            </div>

            <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-6 hover:bg-card/90 transition-all duration-300 transform hover:scale-105">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-card-foreground mb-2">
                <span data-editable="location-title">Location</span>
              </h3>
              <p className="text-sm text-muted-foreground">
                <span data-editable="location">Downtown Culinary District</span>
              </p>
            </div>

            <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-6 hover:bg-card/90 transition-all duration-300 transform hover:scale-105">
              <div className="flex justify-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>
              <h3 className="font-semibold text-card-foreground mb-2">
                <span data-editable="rating-title">Excellence</span>
              </h3>
              <p className="text-sm text-muted-foreground">
                <span data-editable="rating">Award-Winning Cuisine</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
    </section>
  );
}
