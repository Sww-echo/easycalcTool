import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://easycalc.com'; // Replace with your actual domain

  const routes = [
    // Home
    { path: '', priority: 1.0 },

    // Finance
    { path: '/finance', priority: 0.9 },
    { path: '/finance/mortgage', priority: 0.8 },
    { path: '/finance/car-loan', priority: 0.8 },
    { path: '/finance/interest', priority: 0.8 },
    { path: '/finance/investment', priority: 0.8 },

    // Currency
    { path: '/currency', priority: 0.9 },
    { path: '/currency/exchange', priority: 0.8 },

    // Unit
    { path: '/unit', priority: 0.9 },
    { path: '/unit/length', priority: 0.8 },
    { path: '/unit/weight', priority: 0.8 },
    { path: '/unit/temperature', priority: 0.8 },

    // Life
    { path: '/life', priority: 0.9 },
    { path: '/life/bmi', priority: 0.8 },
    { path: '/life/age', priority: 0.8 },
    { path: '/life/date', priority: 0.8 },

    // Math
    { path: '/math', priority: 0.9 },
    { path: '/math/percentage', priority: 0.8 },
    { path: '/math/scientific', priority: 0.8 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route.priority,
  }));
}
