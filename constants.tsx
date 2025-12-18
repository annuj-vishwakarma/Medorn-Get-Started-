
import React from 'react';
import { 
  BarChart3, 
  MapPin, 
  ClipboardCheck, 
  Calendar, 
  Database, 
  TrendingUp, 
  Smartphone,
  Package,
  ShieldCheck,
  Users
} from 'lucide-react';
import { Feature, CaseStudy } from './types';

export const FEATURES: Feature[] = [
  {
    id: 'dcr-01',
    title: 'Daily Call Reporting (DCR)',
    category: 'Field Execution',
    icon: 'ClipboardCheck',
    description: 'Simplify field reporting with a specialized DCR interface. Allow reps to log visits, doctor feedback, and order details in seconds.',
    details: [
      'One-tap submission for Doctor and Chemist visits',
      'Smart validation to prevent duplicate or fake entries',
      'Offline mode for remote area reporting',
      'Instant manager notification and approval workflows'
    ],
    metrics: [
      { label: 'Reporting Speed', value: '3x' },
      { label: 'Compliance Rate', value: '100%' }
    ],
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'tp-01',
    title: 'Tour Planning & Scheduling',
    category: 'Strategy',
    icon: 'Calendar',
    description: 'Optimize coverage with advanced monthly tour plans. Ensure MRs hit high-priority targets and manage deviations effectively.',
    details: [
      'Automated monthly planning based on target frequency',
      'Visual route mapping for optimized travel',
      'Manager-led approval and plan modification',
      'Deviation alerts for unplanned visits'
    ],
    metrics: [
      { label: 'Coverage Increase', value: '25%' },
      { label: 'Travel Cost Saved', value: '15%' }
    ],
    image: 'https://images.unsplash.com/photo-1454165833767-027ffea9e41b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'geo-01',
    title: 'Geo-Fencing & GPS Tracking',
    category: 'Operations',
    icon: 'MapPin',
    description: 'Verify field activities with real-time GPS validation. Ensure every report is backed by actual location data.',
    details: [
      'Automatic time-stamped location check-ins',
      'Geo-fenced visit validation (visit must be at doctor clinic)',
      'Live route tracking for field supervisors',
      'Distance and mileage calculation for reimbursement'
    ],
    metrics: [
      { label: 'Location Accuracy', value: '99.9%' },
      { label: 'Admin Overhead', value: '-40%' }
    ],
    image: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sm-01',
    title: 'Sample & Gift Inventory',
    category: 'Compliance',
    icon: 'Package',
    description: 'Meticulously track the distribution of samples and promo gifts to doctors and chemists for regulatory compliance.',
    details: [
      'Real-time inventory levels per MR',
      'Digital acknowledgement for high-value items',
      'Expiry tracking for medical samples',
      'Automatic stock replenishment alerts'
    ],
    metrics: [
      { label: 'Waste Reduction', value: '30%' },
      { label: 'Audit Readiness', value: 'Instant' }
    ],
    image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ana-02',
    title: 'Pharma Sales Analytics',
    category: 'Intelligence',
    icon: 'TrendingUp',
    description: 'Bridge the gap between activities and sales. Analyze primary and secondary sales data alongside field effort.',
    details: [
      'Custom dashboards for Zonal and Regional managers',
      'Market penetration reports by specialty or region',
      'Top-performing MR and HQ analytics',
      'Drill-down insights into secondary sales trends'
    ],
    metrics: [
      { label: 'Insight Accuracy', value: '100%' },
      { label: 'Decision Speed', value: 'Real-time' }
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-pharma-01',
    industry: 'Pharmaceuticals',
    company: 'Zydus Healthcare',
    title: 'Boosting Field Efficiency by 40%',
    challenge: 'Manual DCR entries were leading to delayed reporting and inaccurate data for a team of 1000+ MRs.',
    solution: 'Implemented Medorn MR Reporting with Geo-fencing and Offline support.',
    results: [
      '40% reduction in reporting time',
      'Zero fake calls detected post-implementation',
      'Real-time visibility for the national sales head'
    ],
    tags: ['Pharma', 'Large Scale', 'Compliance'],
    image: 'https://images.unsplash.com/photo-1563213126-a4273aed2016?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cs-medical-02',
    industry: 'Medical Devices',
    company: 'Apex Ortho-Systems',
    title: 'Optimizing Sample Distribution',
    challenge: 'High shrinkage and expiry rates in medical samples distributed across southern regions.',
    solution: 'Integrated Sample & Gift Inventory module with real-time tracking.',
    results: [
      '30% reduction in sample wastage',
      '100% regulatory compliance for gifted items',
      'Automated replenishment for high-performing reps'
    ],
    tags: ['Medical Device', 'Inventory', 'ROI'],
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600'
  }
];

export const getIcon = (name: string) => {
  switch (name) {
    case 'ClipboardCheck': return <ClipboardCheck className="w-5 h-5" />;
    case 'Calendar': return <Calendar className="w-5 h-5" />;
    case 'MapPin': return <MapPin className="w-5 h-5" />;
    case 'Package': return <Package className="w-5 h-5" />;
    case 'TrendingUp': return <TrendingUp className="w-5 h-5" />;
    case 'Users': return <Users className="w-5 h-5" />;
    case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
    case 'Smartphone': return <Smartphone className="w-5 h-5" />;
    case 'Database': return <Database className="w-5 h-5" />;
    case 'BarChart3': return <BarChart3 className="w-5 h-5" />;
    default: return <Database className="w-5 h-5" />;
  }
};
