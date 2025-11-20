'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, Users, Leaf, Flame, Award } from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  dietary: string[];
  rating: number;
  prepTime: string;
  spiceLevel?: number;
  isSignature?: boolean;
}

const menuData: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Risotto',
    description: 'Creamy Arborio rice with black truffle, wild mushrooms, and aged Parmesan',
    price: 32,
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop',
    category: 'mains',
    dietary: ['vegetarian'],
    rating: 4.9,
    prepTime: '25 min',
    isSignature: true,
  },
  {
    id: '2',
    name: 'Pan-Seared Salmon',
    description: 'Atlantic salmon with lemon herb butter, roasted vegetables, and quinoa pilaf',
    price: 28,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
    category: 'mains',
    dietary: ['gluten-free'],
    rating: 4.8,
    prepTime: '20 min',
  },
  {
    id: '3',
    name: 'Burrata Caprese',
    description: 'Fresh burrata with heirloom tomatoes, basil oil, and aged balsamic',
    price: 18,
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=400&h=300&fit=crop',
    category: 'appetizers',
    dietary: ['vegetarian'],
    rating: 4.7,
    prepTime: '10 min',
  },
  {
    id: '4',
    name: 'Wagyu Beef Tenderloin',
    description: 'Premium A5 Wagyu with roasted bone marrow, seasonal vegetables, and red wine jus',
    price: 65,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
    category: 'mains',
    dietary: [],
    rating: 5.0,
    prepTime: '30 min',
    spiceLevel: 1,
    isSignature: true,
  },
  {
    id: '5',
    name: 'Lobster Bisque',
    description: 'Rich and creamy lobster bisque with cognac cream and fresh chives',
    price: 16,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop',
    category: 'appetizers',
    dietary: [],
    rating: 4.6,
    prepTime: '15 min',
  },
  {
    id: '6',
    name: 'Chocolate Soufflé',
    description: 'Warm dark chocolate soufflé with vanilla bean ice cream and berry coulis',
    price: 14,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop',
    category: 'desserts',
    dietary: ['vegetarian'],
    rating: 4.9,
    prepTime: '35 min',
  },
  {
    id: '7',
    name: 'Spicy Tuna Tartare',
    description: 'Fresh yellowfin tuna with avocado, cucumber, and sesame-soy dressing',
    price: 22,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
    category: 'appetizers',
    dietary: ['gluten-free'],
    rating: 4.8,
    prepTime: '12 min',
    spiceLevel: 2,
  },
  {
    id: '8',
    name: 'Tiramisu',
    description: 'Classic Italian tiramisu with espresso-soaked ladyfingers and mascarpone',
    price: 12,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
    category: 'desserts',
    dietary: ['vegetarian'],
    rating: 4.7,
    prepTime: '5 min',
  },
];

const categories = [
  { id: 'all', name: 'All Items', icon: Users },
  { id: 'appetizers', name: 'Appetizers', icon: Star },
  { id: 'mains', name: 'Main Courses', icon: Award },
  { id: 'desserts', name: 'Desserts', icon: Star },
];

export default function Restaurantmenu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const filteredItems =
    activeCategory === 'all' ? menuData : menuData.filter(item => item.category === activeCategory);

  const getDietaryIcon = (dietary: string) => {
    switch (dietary) {
      case 'vegetarian':
        return <Leaf className="w-3 h-3 text-green-600" />;
      case 'gluten-free':
        return <Award className="w-3 h-3 text-blue-600" />;
      default:
        return null;
    }
  };

  const renderSpiceLevel = (level?: number) => {
    if (!level) return null;
    return (
      <div className="flex items-center gap-1">
        {[...Array(3)].map((_, i) => (
          <Flame
            key={i}
            className={`w-3 h-3 ${i < level ? 'text-red-500' : 'text-muted-foreground/30'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <section id="restaurant-menu" className="bg-background py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
            <span data-editable="menu-title">Our Menu</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="menu-subtitle">
              Crafted with passion, served with excellence. Each dish tells a story of culinary
              artistry and the finest ingredients.
            </span>
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => {
            const IconComponent = category.icon;
            return (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? 'default' : 'outline'}
                onClick={() => setActiveCategory(category.id)}
                className={`
                  px-6 py-3 rounded-full transition-all duration-300 flex items-center gap-2
                  ${
                    activeCategory === category.id
                      ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                      : 'bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground border-border'
                  }
                `}
              >
                <IconComponent className="w-4 h-4" />
                <span data-editable={`category-${category.id}`}>{category.name}</span>
              </Button>
            );
          })}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <Card
              key={item.id}
              className={`
                group overflow-hidden bg-card border-border transition-all duration-500 hover:shadow-2xl
                ${hoveredItem === item.id ? 'scale-105 shadow-2xl' : ''}
              `}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Signature Badge */}
                {item.isSignature && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                    <Award className="w-3 h-3 mr-1" />
                    <span data-editable="signature-badge">Signature</span>
                  </Badge>
                )}

                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full font-semibold">
                  ${item.price}
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors duration-300">
                    <span data-editable={`item-name-${item.id}`}>{item.name}</span>
                  </h3>
                </div>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  <span data-editable={`item-description-${item.id}`}>{item.description}</span>
                </p>

                {/* Meta Information */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    {/* Rating */}
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium text-foreground">{item.rating}</span>
                    </div>

                    {/* Prep Time */}
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{item.prepTime}</span>
                    </div>
                  </div>

                  {/* Spice Level */}
                  {renderSpiceLevel(item.spiceLevel)}
                </div>

                {/* Dietary Information */}
                {item.dietary.length > 0 && (
                  <div className="flex items-center gap-2 mb-4">
                    {item.dietary.map(diet => (
                      <Badge
                        key={diet}
                        variant="secondary"
                        className="flex items-center gap-1 bg-secondary text-secondary-foreground"
                      >
                        {getDietaryIcon(diet)}
                        <span className="capitalize text-xs">{diet}</span>
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Order Button */}
                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group-hover:shadow-lg"
                  size="lg"
                >
                  <span data-editable="order-button">Add to Order</span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-card border border-border rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-card-foreground mb-4">
              <span data-editable="cta-title">Ready to Experience Excellence?</span>
            </h3>
            <p className="text-muted-foreground mb-6">
              <span data-editable="cta-description">
                Reserve your table today and embark on a culinary journey that will delight your
                senses.
              </span>
            </p>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-full"
            >
              <span data-editable="reservation-button">Make a Reservation</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
