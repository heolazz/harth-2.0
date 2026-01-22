import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  demoUrl?: string;
  repoUrl?: string;
  techStack?: string[];
}

export interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  link: string;
}