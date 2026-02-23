import React, { useState } from 'react';
import {
  Layout,
  Grid,
  ShoppingBag,
  Star,
  Layers,
  FileText,
  Award,
  Settings,
  MousePointer2,
  List,
  Blocks,
  ArrowRight
} from 'lucide-react';

const App = () => {
  const [activeArchetype, setActiveArchetype] = useState(null);

  const baseUrl = "https://shop.walterklassen.com";

  const archetypes = [
    {
      id: 'global-entry',
      title: 'Global Entry',
      icon: <Layout className="w-6 h-6" />,
      description: 'The brand doormat and primary navigation hub.',
      count: '1 Page',
      details: 'Hero banners, video backgrounds, and high-level divisional routing.',
      contentSections: ['Full-width Video Hero', 'Divisional CTA Blocks', 'Featured Collections Carousel', 'Instagram Integration Feed'],
      fullList: [
        { name: 'Home Page', path: '/' }
      ]
    },
    {
      id: 'catalog-grid',
      title: 'Catalog Grid',
      icon: <Grid className="w-6 h-6" />,
      description: 'Category-level discovery for gear collections.',
      count: '~12 Pages',
      details: 'Product filtering, sorting, and standardized thumbnail grids.',
      contentSections: ['Collection Header w/ Description', 'Filter Sidebar (Availability, Price)', 'Product Grid (4-column)', 'Pagination Controls'],
      fullList: [
        { name: 'All Products', path: '/collections/all' },
        { name: 'Steadicam Collection', path: '/collections/steadicam' },
        { name: 'Handheld / Gimbal Collection', path: '/collections/handheld-gimbal' },
        { name: 'Vehicle Mounts Collection', path: '/collections/vehicle-mounts' },
        { name: 'Cables Collection', path: '/collections/cables' },
        { name: 'Spare Parts Collection', path: '/collections/spare-parts' },
        { name: 'Apparel Collection', path: '/collections/apparel' },
        { name: 'Sales / Clearance', path: '/collections/sale' }
      ]
    },
    {
      id: 'sales-engine',
      title: 'Sales Engine',
      icon: <ShoppingBag className="w-6 h-6" />,
      description: 'Standard conversion-focused product listings.',
      count: '~50 Pages',
      details: 'Image galleries, SKU selectors, and technical specs.',
      contentSections: ['Product Image Gallery', 'Variant Selectors (Size/Type)', 'Price Display & Add to Cart', 'Accordions for Technical Specs', 'Related Products Recommendation'],
      fullList: [
        { name: 'Mitchell Mount (Only)', path: '/products/mitchell-mount-only' },
        { name: 'Mitchell Plate', path: '/products/mitchell-plate' },
        { name: 'Socket End Block', path: '/products/socket-end-block' },
        { name: 'Crossover Block', path: '/products/crossover-block' },
        { name: 'Doughty Clamp', path: '/products/doughty-clamp' },
        { name: 'Tie-Down Knob', path: '/products/tie-down-knob' },
        { name: 'Rigid Socket Adaptor', path: '/products/rigid-socket-adaptor' },
        { name: 'Carbon Arm', path: '/products/carbon-arm' },
        { name: 'Harness Linings', path: '/products/harness-linings' },
        { name: 'Harness Padding', path: '/products/harness-padding' },
        { name: 'Utility Pouch', path: '/products/utility-pouch' },
        { name: 'Carbon Arm Bag', path: '/products/carbon-arm-bag' },
        { name: 'Triax Cable Holder', path: '/products/triax-cable-holder' },
        { name: 'D-Tap to Lemo Power Cables', path: '/products/d-tap-to-lemo-cable' },
        { name: 'Power Distribution Blocks', path: '/products/power-distribution-block' },
        { name: 'Gimbal Adaptor', path: '/products/gimbal-adaptor' },
        { name: 'Handheld Adaptor', path: '/products/handheld-adaptor' },
        { name: 'Frog Clip', path: '/products/frog-clip' },
        { name: 'SlingShot Elastics', path: '/products/slingshot-elastics' },
        { name: 'WK Fine Jersey Tee', path: '/products/wk-fine-jersey-tee' },
        { name: 'Hard Mount Wrench', path: '/products/hard-mount-wrench' }
      ]
    },
    {
      id: 'flagship-showcase',
      title: 'Flagship Showcase',
      icon: <Star className="w-6 h-6" />,
      description: 'Rich media landing pages for core hardware.',
      count: '4 Pages',
      details: 'Long-form scrolling, embedded video, and professional testimonials.',
      contentSections: ['Cinematic Video Backgrounds', 'Storytelling Image Blocks', 'Feature-by-Feature Highlights', 'Industry Pro Testimonials', 'Interactive Product Specs'],
      fullList: [
        { name: 'SlingShot Rig 2.0 with Harness Kit', path: '/products/slingshot-rig-2-0-with-harness-kit' },
        { name: 'FLEX Harness Kit', path: '/products/flex-harness-kit' },
        { name: 'SingleShot Rig with Harness Kit', path: '/products/singleshot-rig-with-harness-kit' },
        { name: 'SlingShot Harness (Standalone)', path: '/products/slingshot-harness' }
      ]
    },
    {
      id: 'sectional-directory',
      title: 'Sectional Directory',
      icon: <Layers className="w-6 h-6" />,
      description: 'Capabilities overview for non-retail services.',
      count: '3 Pages',
      details: 'Large CTA blocks and routing to service sub-pages.',
      contentSections: ['Full-width Service Banners', 'Portfolio Highlight Blocks', 'Inquiry Call-to-Action', 'Process Explainers'],
      fullList: [
        { name: 'Props Landing', path: '/pages/props' },
        { name: 'Services Landing', path: '/pages/services' },
        { name: 'Build a Kit (Configurator)', path: '/pages/build-a-kit' }
      ]
    },
    {
      id: 'narrative-static',
      title: 'Narrative Static',
      icon: <FileText className="w-6 h-6" />,
      description: 'Operational, legal, and company information.',
      count: '~8 Pages',
      details: 'Clean, text-heavy layouts optimized for readability.',
      contentSections: ['Rich Text Editor Content', 'Contact Form Integration', 'Policy Accordions', 'Legal Footnotes'],
      fullList: [
        { name: 'About Us', path: '/pages/about-us' },
        { name: 'Contact', path: '/pages/contact' },
        { name: 'Shipping & Returns', path: '/pages/shipping-returns' },
        { name: 'Warranty Information', path: '/pages/warranty' },
        { name: 'Privacy Policy', path: '/policies/privacy-policy' },
        { name: 'Terms of Service', path: '/policies/terms-of-service' },
        { name: 'Refund Policy', path: '/policies/refund-policy' }
      ]
    },
    {
      id: 'social-proof',
      title: 'Social Proof List',
      icon: <Award className="w-6 h-6" />,
      description: 'The professional portfolio and industry history.',
      count: '1 Page',
      details: 'Massive tabular/list data showcasing cinematic authority.',
      contentSections: ['Filterable Project List', 'Yearly Archive Categorization', 'Award Badges Section', 'Studio Credential Badges'],
      fullList: [
        { name: 'Film Credits', path: '/pages/film-credits' }
      ]
    },
    {
      id: 'functional-utility',
      title: 'Functional Utility',
      icon: <Settings className="w-6 h-6" />,
      description: 'Session-based system and transactional pages.',
      count: '~7 Pages',
      details: 'Standardized Shopify system templates.',
      contentSections: ['Cart Line Items', 'Checkout Stepper', 'Address Management Forms', 'Login/Registration Inputs', 'Order History Tables'],
      fullList: [
        { name: 'Shopping Cart', path: '/cart' },
        { name: 'Site-wide Search', path: '/search' },
        { name: 'Customer Login', path: '/account/login' },
        { name: 'Account Registration', path: '/account/register' },
        { name: 'Account Dashboard', path: '/account' },
        { name: 'Saved Addresses', path: '/account/addresses' },
        { name: 'Order History', path: '/account' }
      ]
    }
  ];

  const handleLinkClick = (path) => {
    window.open(`${baseUrl}${path}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] p-4 md:p-8 md:pt-12 font-sans text-white">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <header className="mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-[65px] font-bold tracking-tight text-white mb-4 leading-tight">
            Walter Klassen<span className="text-[#F15A38]">.</span><br />
            <span className="font-normal text-white text-3xl md:text-4xl lg:text-[48px]">Structural Inventory</span>
          </h1>
          <p className="text-white text-lg md:text-[21px] max-w-3xl leading-relaxed mt-6">
            Interactive map of shop.walterklassen.com. Explore page archetypes, their internal sections, and visit live URLs.
          </p>
        </header>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {archetypes.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveArchetype(item)}
              className={`group relative bg-[#111111] rounded-[10px] p-6 border transition-all duration-300 cursor-pointer hover:bg-[#1a1a1a]
                ${activeArchetype?.id === item.id
                  ? 'border-white'
                  : 'border-[#222222] hover:border-[#444444]'
                }`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="text-white transition-colors">
                  {item.icon}
                </div>
                <span className="text-xs font-medium text-[#F15A38] tracking-widest">
                  {item.count.replace('~', '')}
                </span>
              </div>
              <h3 className="text-xl font-medium text-white mb-2">{item.title}</h3>
              <p className="text-sm text-white leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Detail Panel */}
        <div className="min-h-[500px]">
          {activeArchetype ? (
            <div className="bg-[#111111] rounded-[10px] border border-[#222222] overflow-hidden animate-in fade-in zoom-in-95 duration-300">
              <div className="h-1 bg-[#F15A38]" />
              <div className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
                  {/* Left: Metadata & Logic */}
                  <div className="md:w-[45%] space-y-10">
                    <div>
                      <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                        {activeArchetype.title}
                      </h2>
                      <p className="text-white text-lg leading-relaxed">
                        {activeArchetype.description}
                      </p>
                    </div>

                    <div className="space-y-8">
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-[0.15em] mb-4 flex items-center">
                          <MousePointer2 className="w-4 h-4 mr-3" /> Design Logic
                        </h4>
                        <div className="bg-[#1A1A1A] p-5 rounded-[10px] border border-[#333333]">
                          <p className="text-sm text-white leading-relaxed">
                            {activeArchetype.details}
                          </p>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-[0.15em] mb-4 flex items-center">
                          <Blocks className="w-4 h-4 mr-3" /> Content Sections
                        </h4>
                        <ul className="space-y-4">
                          {activeArchetype.contentSections.map((section, idx) => (
                            <li key={idx} className="text-sm font-medium text-white flex items-start">
                              <span className="text-[#F15A38] mr-4">•</span> {section}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Right: Full Inventory */}
                  <div className="md:w-[55%] flex flex-col">
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#222222]">
                      <h4 className="text-xs font-bold text-white uppercase tracking-[0.15em] flex items-center">
                        <List className="w-4 h-4 mr-3" /> Page Directory
                      </h4>
                      <span className="text-xs text-[#F15A38] tracking-widest font-medium">
                        {activeArchetype.fullList.length} Entries
                      </span>
                    </div>

                    <div className="flex-1 max-h-[500px] overflow-y-auto pr-4 custom-scrollbar">
                      <div className="grid grid-cols-1 gap-2">
                        {activeArchetype.fullList.map((page, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleLinkClick(page.path)}
                            className="group flex items-center justify-between w-full p-4 rounded-[10px] border border-[#222222] bg-[#1A1A1A] hover:bg-[#222222] hover:border-white text-left transition-all duration-200"
                          >
                            <span className="text-base text-white font-medium transition-colors">
                              {page.name}
                            </span>
                            <ArrowRight className="w-5 h-5 text-white opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-[450px] flex flex-col items-center justify-center bg-[#111111] rounded-[10px] border border-[#222222] text-white">
              <div className="w-20 h-20 bg-[#1A1A1A] rounded-full flex items-center justify-center mb-6">
                <Layout className="w-8 h-8 opacity-40" />
              </div>
              <p className="text-lg font-medium text-white mb-2">Select an archetype to browse structure</p>
              <p className="text-sm text-white">Viewing standard UI sections and live inventory</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-20 pb-8 text-xs text-white uppercase tracking-[0.2em]">
          Structural Audit of Walter Klassen Digital Ecosystem • Feb 2024
        </footer>
      </div>
    </div>
  );
};

export default App;
