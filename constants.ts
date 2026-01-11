import { Project } from './types';

export const COMPANY_NAME = "THE SHRIKS";
export const HERO_HEADLINE = "VISIT OUR CLIENT WEBSITES";
export const HERO_SUBTEXT = "We build digital products that prioritize clarity, performance, and purpose. Below is a curated selection of our recent client demonstrations.";

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'FOR THE RESTRAUNTS OF LONDON',
    description: 'A seasonal dining experience bringing European tradition.',
    imageUrl: '/images/restaurant.png',
    link: 'https://restruants-nine.vercel.app/',
    category: 'PREVIOUS CLIENT'
  },
  {
    id: '2',
    title: 'FOR THE SPAs OF LONDON',
    description: 'Example of a luxury spa and wellness brand focusing on rediscovering inner radiance.',
    imageUrl: '/images/spa.png',
    link: 'https://spa-vert.vercel.app/',
    category: 'PREVIOUS CLIENT'
  },
  {
    id: '3',
    title: 'FOR THE GYM OWNER',
    description: 'A high-energy gym website designed to convert visitors with bold typography and clear calls to action.',
    imageUrl: '/images/gym.png',
    link: 'https://gym-phi-tan.vercel.app/',
    category: 'PREVIOUS CLIENT'
  },
  {
    id: '4',
    title: 'FOR THE CAFEs OF LONDON',
    description: 'This layout highlights craft and warmth, perfect for specialty coffee houses and local artisanal brands.',
    imageUrl: '/images/cafe.png',
    link: 'https://cafe-taupe-xi.vercel.app/',
    category: 'PREVIOUS CLIENT'
  }
];
