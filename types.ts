import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface PlotType {
  size: string;
  target: string;
  priceStart: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}