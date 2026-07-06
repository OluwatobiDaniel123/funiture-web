'use client';
import React, { useState, useMemo } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import AppImage from '@/components/ui/AppImage';

interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  description: string;
  image: string;
  alt: string;
  span: 'tall' | 'wide' | 'normal';
  tags: string[];
  budget: string;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Kensington Penthouse Living',
    category: 'Living Room',
    location: 'London, UK',
    year: '2024',
    description:
      'A full living room transformation featuring the Meridian Sectional and custom walnut shelving units, designed for a penthouse with floor-to-ceiling windows.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_19564ffbc-1766771030439.png',
    alt: 'Luxury penthouse living room with large sectional sofa and floor-to-ceiling windows overlooking city',
    span: 'tall',
    tags: ['Sectional Sofa', 'Custom Shelving', 'Walnut'],
    budget: '$45,000',
  },
  {
    id: '2',
    title: 'Nordic Dining Retreat',
    category: 'Dining Room',
    location: 'Stockholm, Sweden',
    year: '2024',
    description:
      'Scandinavian-inspired dining space with the Oslo Dining Table, custom pendant lighting, and linen upholstered chairs.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1fa833c2f-1772213726050.png',
    alt: 'Elegant Scandinavian dining room with solid oak table and linen chairs in warm natural light',
    span: 'normal',
    tags: ['Dining Table', 'Pendant Lighting', 'Oak'],
    budget: '$18,000',
  },
  {
    id: '3',
    title: 'Malibu Coastal Bedroom',
    category: 'Bedroom',
    location: 'Malibu, CA',
    year: '2024',
    description:
      'Serene coastal bedroom featuring the Palazzo King Bed, custom nightstands, and a bespoke wardrobe in bleached oak.',
    image: 'https://images.unsplash.com/photo-1634207523205-cf9ef97a31d1',
    alt: 'Serene coastal bedroom with upholstered king bed and bleached oak wardrobe near ocean-view windows',
    span: 'wide',
    tags: ['King Bed', 'Wardrobe', 'Bleached Oak'],
    budget: '$32,000',
  },
  {
    id: '4',
    title: 'Tribeca Loft Office',
    category: 'Office',
    location: 'New York, USA',
    year: '2023',
    description:
      'Industrial-chic home office in a Tribeca loft. Custom steel and walnut desk, Arc Task Chairs, and built-in library shelving.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1a7cdafa6-1773156544660.png',
    alt: 'Industrial home office in Tribeca loft with custom walnut desk and built-in library shelving',
    span: 'normal',
    tags: ['Custom Desk', 'Task Chair', 'Library Shelving'],
    budget: '$22,000',
  },
  {
    id: '5',
    title: 'Amalfi Terrace Lounge',
    category: 'Outdoor',
    location: 'Positano, Italy',
    year: '2024',
    description:
      'Clifftop terrace furnished with the Coastal Outdoor Sofa Set and custom teak dining area, overlooking the Amalfi Coast.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_137ab6aed-1777756836965.png',
    alt: 'Luxury outdoor terrace with teak sofa set and dining area overlooking the Amalfi Coast',
    span: 'tall',
    tags: ['Outdoor Sofa', 'Teak Dining', 'All-Weather'],
    budget: '$28,000',
  },
  {
    id: '6',
    title: 'Marais Apartment Kitchen',
    category: 'Kitchen',
    location: 'Paris, France',
    year: '2023',
    description:
      'Bespoke kitchen cabinetry in matte sage green with brass hardware, integrated appliances, and a Calacatta marble island.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1b064b32b-1777709630284.png',
    alt: 'Bespoke sage green kitchen with brass hardware and Calacatta marble island in Parisian apartment',
    span: 'normal',
    tags: ['Custom Cabinetry', 'Marble Island', 'Brass Hardware'],
    budget: '$55,000',
  },
  {
    id: '7',
    title: 'Hamptons Summer Retreat',
    category: 'Living Room',
    location: 'Hamptons, NY',
    year: '2023',
    description:
      'Relaxed luxury living room for a Hamptons beach house. Linen sofas, rattan accents, and the Contour Marble Coffee Table.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_17883bc6d-1772204256708.png',
    alt: 'Relaxed Hamptons beach house living room with linen sofas, rattan accents and marble coffee table',
    span: 'wide',
    tags: ['Linen Sofa', 'Rattan', 'Marble Coffee Table'],
    budget: '$38,000',
  },
  {
    id: '8',
    title: 'Kyoto-Inspired Bedroom',
    category: 'Bedroom',
    location: 'Kyoto, Japan',
    year: '2023',
    description:
      'Minimalist bedroom drawing from Japanese wabi-sabi philosophy. Low platform bed, shoji-inspired wardrobe, and natural linen textiles.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1627cc74f-1772213726446.png',
    alt: 'Minimalist Japanese-inspired bedroom with low platform bed and shoji wardrobe in natural materials',
    span: 'normal',
    tags: ['Platform Bed', 'Shoji Wardrobe', 'Wabi-Sabi'],
    budget: '$19,000',
  },
  {
    id: '9',
    title: 'Chelsea Townhouse Dining',
    category: 'Dining Room',
    location: 'London, UK',
    year: '2024',
    description:
      'Dramatic dining room in a Chelsea townhouse. Smoked oak table for 10, velvet dining chairs, and a custom chandelier.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1acdf2387-1772455316438.png',
    alt: 'Dramatic Chelsea townhouse dining room with smoked oak table for ten and velvet chairs',
    span: 'normal',
    tags: ['Smoked Oak', 'Velvet Chairs', 'Chandelier'],
    budget: '$41,000',
  },
  {
    id: '10',
    title: 'Beverly Hills Home Office',
    category: 'Office',
    location: 'Beverly Hills, CA',
    year: '2024',
    description:
      'Executive home office with custom built-ins, leather-wrapped desk, and a curated art collection. Designed for a film producer.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1e70321c4-1783198685203.png',
    alt: 'Executive Beverly Hills home office with custom built-ins and leather desk for film producer',
    span: 'tall',
    tags: ['Custom Built-ins', 'Leather Desk', 'Executive'],
    budget: '$67,000',
  },
  {
    id: '11',
    title: 'Santorini Villa Terrace',
    category: 'Outdoor',
    location: 'Santorini, Greece',
    year: '2023',
    description:
      'Whitewashed terrace with custom outdoor lounge furniture, a daybed, and a dining set — all in weather-resistant teak.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_144a541f3-1767413621038.png',
    alt: 'Whitewashed Santorini villa terrace with teak outdoor lounge furniture and daybed overlooking caldera',
    span: 'wide',
    tags: ['Outdoor Lounge', 'Daybed', 'Teak'],
    budget: '$24,000',
  },
  {
    id: '12',
    title: 'Brooklyn Brownstone Kitchen',
    category: 'Kitchen',
    location: 'Brooklyn, NY',
    year: '2023',
    description:
      'Warm, inviting kitchen in a Brooklyn brownstone. Custom navy cabinetry, butcher block island, and open shelving in solid oak.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1e4861fc9-1773156546256.png',
    alt: 'Warm Brooklyn brownstone kitchen with navy cabinetry, butcher block island and oak open shelving',
    span: 'normal',
    tags: ['Navy Cabinetry', 'Butcher Block', 'Open Shelving'],
    budget: '$48,000',
  },
];

const categories = ['All', 'Living Room', 'Bedroom', 'Dining Room', 'Office', 'Outdoor', 'Kitchen'];

interface ProjectCardProps {
  project: Project;
  onSelect: (p: Project) => void;
}

function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl cursor-pointer card-lift border border-border/40 bg-card ${
        project.span === 'tall' ? 'row-span-2' : project.span === 'wide' ? 'col-span-2' : ''
      }`}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(project)}
      aria-label={`View project: ${project.title}`}
    >
      <div
        className={`relative w-full overflow-hidden ${
          project.span === 'tall' ? 'h-full min-h-[480px]' : 'aspect-[4/3]'
        }`}
      >
        <AppImage
          src={project.image}
          alt={project.alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-accent/90 backdrop-blur-sm text-accent-foreground text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
            {project.category}
          </span>
        </div>

        {/* Content overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <p className="text-white/70 text-xs font-medium mb-1 tracking-wide">
            {project.location} · {project.year}
          </p>
          <h3 className="text-white font-display text-lg italic leading-snug mb-2">
            {project.title}
          </h3>
          <div className="flex flex-wrap gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
            {project.tags?.map((tag) => (
              <span
                key={tag}
                className="bg-white/20 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
            <span className="text-white/80 text-xs">View Project</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div className="absolute inset-0 bg-foreground/70 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-background rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Image */}
        <div className="relative aspect-[16/9] w-full">
          <AppImage
            src={project.image}
            alt={project.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-background transition-colors"
            aria-label="Close project details"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
          <div className="absolute bottom-4 left-6">
            <span className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
              {project.category}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="font-display text-2xl italic text-foreground leading-tight">
                {project.title}
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                {project.location} · {project.year}
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                Project Value
              </p>
              <p className="font-display text-xl italic text-accent">{project.budget}</p>
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed mb-6">{project.description}</p>

          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Furniture Used
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags?.map((tag) => (
                <span
                  key={tag}
                  className="bg-secondary text-foreground text-sm px-3 py-1.5 rounded-full border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <a
              href={`https://wa.me/1234567890?text=Hi, I'm interested in a project similar to "${project.title}"`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold py-3 px-5 rounded-full transition-colors text-sm"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Inquire via WhatsApp
            </a>
            <button
              onClick={onClose}
              className="px-5 py-3 rounded-full border border-border text-foreground text-sm font-medium hover:bg-secondary transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const stats = [
    { value: '200+', label: 'Projects Completed' },
    { value: '18', label: 'Countries Served' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '12', label: 'Years of Craft' },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-20">
        {/* Hero */}
        <section className="relative overflow-hidden bg-secondary/30 py-24 px-6">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-accent blur-3xl" />
          </div>
          <div className="max-w-4xl mx-auto text-center relative">
            <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4">
              Our Portfolio
            </p>
            <h1 className="font-display text-5xl md:text-6xl italic text-foreground leading-tight mb-6">
              Spaces We've
              <br />
              <span className="text-accent">Brought to Life</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
              Each project is a collaboration — a story of craft, vision, and the pursuit of spaces
              that feel as extraordinary as they look.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-border bg-card">
          <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-4xl italic text-accent mb-1">{s.value}</p>
                <p className="text-muted-foreground text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Filters */}
        <section className="sticky top-20 z-30 bg-background/90 backdrop-blur-md border-b border-border px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto scrollbar-hide">
            <span className="text-muted-foreground text-xs font-semibold uppercase tracking-widest mr-2 flex-shrink-0">
              Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-accent text-accent-foreground shadow-sm'
                    : 'bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80'
                }`}
              >
                {cat}
                {cat !== 'All' && (
                  <span className="ml-1.5 text-xs opacity-60">
                    ({projects.filter((p) => p.category === cat).length})
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Masonry Gallery */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-muted-foreground"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="m9 9 6 6M15 9l-6 6" />
                </svg>
              </div>
              <h3 className="font-display text-xl italic text-foreground mb-2">
                No projects found
              </h3>
              <p className="text-muted-foreground text-sm">Try selecting a different category.</p>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {filtered.map((project) => (
                <div key={project.id} className="break-inside-avoid mb-5">
                  <div
                    className="group relative overflow-hidden rounded-2xl cursor-pointer border border-border/40 bg-card card-lift"
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setSelectedProject(project)}
                    aria-label={`View project: ${project.title}`}
                  >
                    <div
                      className={`relative w-full overflow-hidden ${
                        project.span === 'tall'
                          ? 'aspect-[3/4]'
                          : project.span === 'wide'
                          ? 'aspect-[4/3]'
                          : 'aspect-[4/3]'
                      }`}
                    >
                      <AppImage
                        src={project.image}
                        alt={project.alt}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

                      {/* Category badge */}
                      <div className="absolute top-4 left-4">
                        <span className="bg-accent/90 backdrop-blur-sm text-accent-foreground text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                          {project.category}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <p className="text-white/60 text-xs font-medium mb-1 tracking-wide">
                          {project.location} · {project.year}
                        </p>
                        <h3 className="text-white font-display text-lg italic leading-snug mb-2">
                          {project.title}
                        </h3>
                        <div className="flex flex-wrap gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                          {project.tags?.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="bg-white/20 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="mt-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-400 delay-75">
                          <span className="text-white/80 text-xs font-medium">View Details</span>
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CTA */}
        <section className="bg-foreground text-primary-foreground py-20 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4">
              Start Your Project
            </p>
            <h2 className="font-display text-4xl italic mb-5 leading-tight">
              Ready to Transform
              <br />
              Your Space?
            </h2>
            <p className="text-primary-foreground/70 mb-8 leading-relaxed">
              Our design team works with you from concept to completion. Let's create something
              extraordinary together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="btn-primary inline-flex items-center justify-center gap-2"
              >
                Start a Conversation
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href={`https://wa.me/1234567890?text=Hi, I'd like to discuss a furniture project`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold py-3 px-6 rounded-full transition-colors text-sm"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </main>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
