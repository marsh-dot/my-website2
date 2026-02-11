// Import React to provide the 'React' namespace for ReactNode type definitions
import React from 'react';

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface Industry {
  id: string;
  name: string;
  icon: React.ReactNode;
}
