// src/component/product/ProductList.jsx
import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useParams, Link } from 'react-router-dom';
import Header from '../header/Header';
import Section5 from '../sections/Section5';
import './product.css';

// Reference Data aligned with https://precastengineering.org/
export const CATEGORY_DEFINITIONS = [
  { id: 'all', label: 'All Products', short: 'All', count: 24, img: '/molds/c1.png' },
  { id: 'vaults', label: 'Utility Vaults', short: 'Vaults', count: 5, img: '/molds/c2.png' },
  { id: 'drainage', label: 'Stormwater & Trench', short: 'Drainage', count: 4, img: '/molds/t1.png' },
  { id: 'municipal', label: 'Municipal Castings', short: 'Municipal', count: 4, img: '/molds/c6.png' },
  { id: 'precast', label: 'Box & Culvert Molds', short: 'Culverts', count: 4, img: '/molds/c11.png' },
  { id: 'channels', label: 'Linear Channels', short: 'Channels', count: 4, img: '/molds/t4.png' },
  { id: 'custom', label: 'Custom OEM Tooling', short: 'Custom Tooling', count: 3, img: '/molds/c8.png' }
];

export const PRODUCTS_MASTER = [
  // UTILITY VAULTS
  {
    id: 'p-1',
    category: 'vaults',
    brand: 'PEG VAULT PRO',
    title: 'Modular Utility Vault Formwork - 48" x 48" Collapsible Core',
    price: 3450,
    priceUnit: '/ piece',
    priceRangeId: 'mid',
    size: '48" x 48" x 60" ID',
    approxSize: '36" - 60"',
    loadRating: 'AASHTO HS-25',
    material: 'ASTM A536 Ductile Iron',
    moldType: 'Collapsible Core',
    compliance: 'DOT Approved',
    inStock: true,
    ratingScore: 4.9,
    reviewsCount: 38,
    img: '/molds/c1.png'
  },
  {
    id: 'p-2',
    category: 'vaults',
    brand: 'PEG HEAVY CORE',
    title: 'Heavy Traffic Underground Power Splice Chamber Form',
    price: 4950,
    priceUnit: '/ set',
    priceRangeId: 'high',
    size: '72" x 72" x 84" ID',
    approxSize: '60" - 96"',
    loadRating: 'AASHTO HS-25',
    material: 'Heavy Welded Steel Plate',
    moldType: 'Modular Sectional',
    compliance: 'DOT Approved',
    inStock: true,
    ratingScore: 4.8,
    reviewsCount: 22,
    img: '/molds/c2.png'
  },
  {
    id: 'p-3',
    category: 'vaults',
    brand: 'PEG TELECOM',
    title: 'Precision Communication Pull Box Mold with Knockouts',
    price: 1890,
    priceUnit: '/ piece',
    priceRangeId: 'low',
    size: '30" x 48" x 36"',
    approxSize: '36" - 60"',
    loadRating: 'AASHTO H-20',
    material: 'Q235 Fabricated Steel',
    moldType: 'Hinged Wall',
    compliance: 'Buy America Compliant',
    inStock: false,
    ratingScore: 4.7,
    reviewsCount: 19,
    img: '/molds/c3.png'
  },
  {
    id: 'p-4',
    category: 'vaults',
    brand: 'TITAN VAULT',
    title: 'Double-Bay Electrical Transformer Vault Form Assembly',
    price: 7200,
    priceUnit: '/ system',
    priceRangeId: 'ultra',
    size: '96" x 120" x 90"',
    approxSize: '96"+ Custom',
    loadRating: 'FAA Airport',
    material: 'Heavy Welded Steel Plate',
    moldType: 'Modular Sectional',
    compliance: 'DOT Approved',
    inStock: true,
    ratingScore: 5.0,
    reviewsCount: 14,
    img: '/molds/c4.png'
  },
  {
    id: 'p-5',
    category: 'vaults',
    brand: 'PEG UTILITY',
    title: 'Square Handhole / Meter Box Mold with Cast Lip',
    price: 1250,
    priceUnit: '/ piece',
    priceRangeId: 'low',
    size: '24" x 24" x 24"',
    approxSize: 'Under 36"',
    loadRating: 'AASHTO H-20',
    material: 'Q235 Fabricated Steel',
    moldType: 'Tapered Strip',
    compliance: 'AASHTO M306',
    inStock: true,
    ratingScore: 4.6,
    reviewsCount: 31,
    img: '/molds/c5.png'
  },

  // STORMWATER & TRENCH
  {
    id: 'p-6',
    category: 'drainage',
    brand: 'PEG DRAINAGE',
    title: 'Continuous Sloped Trench Drain Steel Mold - 12" Width',
    price: 2150,
    priceUnit: '/ 8ft section',
    priceRangeId: 'mid',
    size: '12" x 96" x 18"',
    approxSize: '60" - 96"',
    loadRating: 'AASHTO HS-25',
    material: 'Heavy Welded Steel Plate',
    moldType: 'Hinged Wall',
    compliance: 'DOT Approved',
    inStock: true,
    ratingScore: 4.9,
    reviewsCount: 45,
    img: '/molds/t1.png'
  },
  {
    id: 'p-7',
    category: 'drainage',
    brand: 'PEG INLET PRO',
    title: 'Precast Catch Basin Formwork with Dual Pipe Knockouts',
    price: 3600,
    priceUnit: '/ assembly',
    priceRangeId: 'mid',
    size: '36" x 36" x 48"',
    approxSize: '36" - 60"',
    loadRating: 'AASHTO H-20',
    material: 'ASTM A536 Ductile Iron',
    moldType: 'Collapsible Core',
    compliance: 'ASTM C478',
    inStock: true,
    ratingScore: 4.8,
    reviewsCount: 29,
    img: '/molds/t2.png'
  },
  {
    id: 'p-8',
    category: 'drainage',
    brand: 'TITAN TRENCH',
    title: 'High-Flow Airport Runway Slotted Channel Mold',
    price: 5800,
    priceUnit: '/ set',
    priceRangeId: 'high',
    size: '20" x 120" x 24"',
    approxSize: '96"+ Custom',
    loadRating: 'FAA Airport',
    material: 'Heavy Welded Steel Plate',
    moldType: 'Fixed Outer Jacket',
    compliance: 'DOT Approved',
    inStock: false,
    ratingScore: 4.9,
    reviewsCount: 16,
    img: '/molds/t3.png'
  },
  {
    id: 'p-9',
    category: 'drainage',
    brand: 'PEG DRAINAGE',
    title: 'Highway Curb Inlet Basin Mold with Throat Transition',
    price: 3950,
    priceUnit: '/ piece',
    priceRangeId: 'mid',
    size: '48" x 36" x 42"',
    approxSize: '36" - 60"',
    loadRating: 'AASHTO HS-25',
    material: 'Q235 Fabricated Steel',
    moldType: 'Hinged Wall',
    compliance: 'Buy America Compliant',
    inStock: true,
    ratingScore: 4.7,
    reviewsCount: 27,
    img: '/molds/t5.png'
  },

  // MUNICIPAL CASTINGS
  {
    id: 'p-10',
    category: 'municipal',
    brand: 'PEG FOUNDRY',
    title: 'AASHTO M306 Manhole Ring & Cover Mold - 30" Opening',
    price: 1650,
    priceUnit: '/ piece',
    priceRangeId: 'low',
    size: '30" Dia x 8" Height',
    approxSize: 'Under 36"',
    loadRating: 'AASHTO HS-25',
    material: 'ASTM A536 Ductile Iron',
    moldType: 'Tapered Strip',
    compliance: 'AASHTO M306',
    inStock: true,
    ratingScore: 4.9,
    reviewsCount: 62,
    img: '/molds/c6.png'
  },
  {
    id: 'p-11',
    category: 'municipal',
    brand: 'PEG CASTINGS',
    title: 'Water / Sewer Cam-Lock Watertight Manhole Casting Die',
    price: 2250,
    priceUnit: '/ piece',
    priceRangeId: 'mid',
    size: '32" Dia Frame',
    approxSize: 'Under 36"',
    loadRating: 'AASHTO HS-25',
    material: 'Gray Iron Class 35B',
    moldType: 'Fixed Outer Jacket',
    compliance: 'DOT Approved',
    inStock: true,
    ratingScore: 4.8,
    reviewsCount: 34,
    img: '/molds/c7.png'
  },
  {
    id: 'p-12',
    category: 'municipal',
    brand: 'PEG MUNICIPAL',
    title: 'Round Precast Manhole Cone & Riser Steel Form - 48" ID',
    price: 4400,
    priceUnit: '/ set',
    priceRangeId: 'high',
    size: '48" ID x 48" Height',
    approxSize: '36" - 60"',
    loadRating: 'AASHTO HS-25',
    material: 'Heavy Welded Steel Plate',
    moldType: 'Modular Sectional',
    compliance: 'ASTM C478',
    inStock: false,
    ratingScore: 4.9,
    reviewsCount: 18,
    img: '/molds/c9.png'
  },
  {
    id: 'p-13',
    category: 'municipal',
    brand: 'PEG FOUNDRY',
    title: 'Flanged Catch Basin Grate & Frame Tooling Die',
    price: 1850,
    priceUnit: '/ piece',
    priceRangeId: 'low',
    size: '24" x 24" Frame',
    approxSize: 'Under 36"',
    loadRating: 'AASHTO H-20',
    material: 'ASTM A536 Ductile Iron',
    moldType: 'Tapered Strip',
    compliance: 'AASHTO M306',
    inStock: true,
    ratingScore: 4.6,
    reviewsCount: 41,
    img: '/molds/c10.png'
  },

  // BOX & CULVERT MOLDS
  {
    id: 'p-14',
    category: 'precast',
    brand: 'TITAN CULVERT',
    title: 'Single-Cell Box Culvert Mold - 6ft x 6ft with Fillets',
    price: 6850,
    priceUnit: '/ section',
    priceRangeId: 'ultra',
    size: '72" x 72" x 96" Length',
    approxSize: '60" - 96"',
    loadRating: 'AASHTO HS-25',
    material: 'Heavy Welded Steel Plate',
    moldType: 'Collapsible Core',
    compliance: 'DOT Approved',
    inStock: true,
    ratingScore: 5.0,
    reviewsCount: 23,
    img: '/molds/c11.png'
  },
  {
    id: 'p-15',
    category: 'precast',
    brand: 'PEG STRUCTURAL',
    title: 'Twin-Cell Modular Stormwater Culvert Core System',
    price: 9400,
    priceUnit: '/ assembly',
    priceRangeId: 'ultra',
    size: '120" x 72" x 96"',
    approxSize: '96"+ Custom',
    loadRating: 'AASHTO HS-25',
    material: 'Heavy Welded Steel Plate',
    moldType: 'Modular Sectional',
    compliance: 'DOT Approved',
    inStock: false,
    ratingScore: 4.9,
    reviewsCount: 11,
    img: '/molds/c12.png'
  },
  {
    id: 'p-16',
    category: 'precast',
    brand: 'TITAN CULVERT',
    title: 'Precast Bridge Deck Abutment & Wingwall Formwork',
    price: 5200,
    priceUnit: '/ system',
    priceRangeId: 'high',
    size: '84" x 96" Form',
    approxSize: '60" - 96"',
    loadRating: 'FAA Airport',
    material: 'Q235 Fabricated Steel',
    moldType: 'Hinged Wall',
    compliance: 'Buy America Compliant',
    inStock: true,
    ratingScore: 4.8,
    reviewsCount: 15,
    img: '/molds/c1.png'
  },
  {
    id: 'p-17',
    category: 'precast',
    brand: 'PEG STRUCTURAL',
    title: 'Standard Highway Box Culvert Joint Pallet & Header Ring',
    price: 2450,
    priceUnit: '/ piece',
    priceRangeId: 'mid',
    size: '48" x 48" Header',
    approxSize: '36" - 60"',
    loadRating: 'AASHTO HS-25',
    material: 'ASTM A536 Ductile Iron',
    moldType: 'Fixed Outer Jacket',
    compliance: 'AASHTO M306',
    inStock: true,
    ratingScore: 4.7,
    reviewsCount: 28,
    img: '/molds/c3.png'
  },

  // LINEAR CHANNELS
  {
    id: 'p-18',
    category: 'channels',
    brand: 'PEG CHANNEL',
    title: 'Precision U-Channel Concrete Mold with Interlocking Keyway',
    price: 2200,
    priceUnit: '/ 10ft run',
    priceRangeId: 'mid',
    size: '14" x 120" x 16"',
    approxSize: '96"+ Custom',
    loadRating: 'AASHTO H-20',
    material: 'Heavy Welded Steel Plate',
    moldType: 'Hinged Wall',
    compliance: 'DOT Approved',
    inStock: true,
    ratingScore: 4.8,
    reviewsCount: 33,
    img: '/molds/t4.png'
  },
  {
    id: 'p-19',
    category: 'channels',
    brand: 'TITAN FLOW',
    title: 'Heavy Commercial Perimeter Channel Mold with Grate Seat',
    price: 2850,
    priceUnit: '/ section',
    priceRangeId: 'mid',
    size: '16" x 96" x 20"',
    approxSize: '60" - 96"',
    loadRating: 'AASHTO HS-25',
    material: 'ASTM A536 Ductile Iron',
    moldType: 'Fixed Outer Jacket',
    compliance: 'DOT Approved',
    inStock: true,
    ratingScore: 4.9,
    reviewsCount: 20,
    img: '/molds/t6.png'
  },
  {
    id: 'p-20',
    category: 'channels',
    brand: 'PEG CHANNEL',
    title: 'Deep Infiltration Trench Form with Slotted Perforations',
    price: 3400,
    priceUnit: '/ unit',
    priceRangeId: 'mid',
    size: '24" x 96" x 36"',
    approxSize: '60" - 96"',
    loadRating: 'AASHTO H-20',
    material: 'Q235 Fabricated Steel',
    moldType: 'Hinged Wall',
    compliance: 'ASTM C478',
    inStock: false,
    ratingScore: 4.7,
    reviewsCount: 17,
    img: '/molds/t7.png'
  },
  {
    id: 'p-21',
    category: 'channels',
    brand: 'TITAN FLOW',
    title: 'Radius Sloped Trench Form for Highway Interchanges',
    price: 4600,
    priceUnit: '/ run',
    priceRangeId: 'high',
    size: '18" x 120" x 22"',
    approxSize: '96"+ Custom',
    loadRating: 'FAA Airport',
    material: 'Heavy Welded Steel Plate',
    moldType: 'Modular Sectional',
    compliance: 'DOT Approved',
    inStock: true,
    ratingScore: 5.0,
    reviewsCount: 9,
    img: '/molds/t2.png'
  },

  // CUSTOM OEM TOOLING
  {
    id: 'p-22',
    category: 'custom',
    brand: 'PEG OEM PATTERNS',
    title: 'Turnkey CNC-Machined Foundry Casting Patterns & Matchplates',
    price: 5500,
    priceUnit: '/ tool build',
    priceRangeId: 'high',
    size: 'Custom 3D CAD Envelope',
    approxSize: '96"+ Custom',
    loadRating: 'FAA Airport',
    material: 'ASTM A536 Ductile Iron',
    moldType: 'Modular Sectional',
    compliance: 'Buy America Compliant',
    inStock: true,
    ratingScore: 5.0,
    reviewsCount: 26,
    img: '/molds/c8.png'
  },
  {
    id: 'p-23',
    category: 'custom',
    brand: 'PEG OEM PATTERNS',
    title: 'PE-Stamped Architectural Precast Spandrel Steel Form',
    price: 8900,
    priceUnit: '/ assembly',
    priceRangeId: 'ultra',
    size: 'Architectural Spec',
    approxSize: '96"+ Custom',
    loadRating: 'AASHTO HS-25',
    material: 'Heavy Welded Steel Plate',
    moldType: 'Fixed Outer Jacket',
    compliance: 'DOT Approved',
    inStock: false,
    ratingScore: 4.9,
    reviewsCount: 13,
    img: '/molds/c5.png'
  },
  {
    id: 'p-24',
    category: 'custom',
    brand: 'PEG OEM PATTERNS',
    title: 'DOT-Certified Retaining Wall Block Interlocking Steel Mold',
    price: 3200,
    priceUnit: '/ mold unit',
    priceRangeId: 'mid',
    size: '48" x 24" x 24"',
    approxSize: '36" - 60"',
    loadRating: 'AASHTO H-20',
    material: 'Q235 Fabricated Steel',
    moldType: 'Collapsible Core',
    compliance: 'DOT Approved',
    inStock: true,
    ratingScore: 4.8,
    reviewsCount: 39,
    img: '/molds/c4.png'
  }
];

const FILTER_ACCORDION_SECTIONS = [
  {
    id: 'collections',
    title: 'TOP COLLECTIONS',
    options: [
      { id: 'vaults', label: 'Utility Vaults' },
      { id: 'drainage', label: 'Stormwater & Trench' },
      { id: 'municipal', label: 'Municipal Castings' },
      { id: 'precast', label: 'Box & Culvert Molds' },
      { id: 'channels', label: 'Linear Channels' },
      { id: 'custom', label: 'Custom OEM Tooling' }
    ]
  },
  {
    id: 'loadRating',
    title: 'LOAD RATING',
    options: [
      { id: 'AASHTO HS-25', label: 'AASHTO HS-25 (Heavy Commercial)' },
      { id: 'AASHTO H-20', label: 'AASHTO H-20 (Highway Traffic)' },
      { id: 'FAA Airport', label: 'FAA Airport / Industrial' }
    ]
  },
  {
    id: 'moldType',
    title: 'MOLD CORE TYPE',
    options: [
      { id: 'Collapsible Core', label: 'Collapsible Core' },
      { id: 'Hinged Wall', label: 'Hinged Wall' },
      { id: 'Modular Sectional', label: 'Modular Sectional' },
      { id: 'Fixed Outer Jacket', label: 'Fixed Outer Jacket' },
      { id: 'Tapered Strip', label: 'Tapered Strip' }
    ]
  },
  {
    id: 'materials',
    title: 'MATERIALS',
    options: [
      { id: 'ASTM A536 Ductile Iron', label: 'ASTM A536 Ductile Iron' },
      { id: 'Heavy Welded Steel Plate', label: 'Heavy Welded Steel Plate' },
      { id: 'Q235 Fabricated Steel', label: 'Q235 Fabricated Steel' },
      { id: 'Gray Iron Class 35B', label: 'Gray Iron Class 35B' }
    ]
  },
  {
    id: 'approxSize',
    title: 'APPROXIMATE SIZE',
    options: [
      { id: 'Under 36"', label: 'Under 36" Opening' },
      { id: '36" - 60"', label: '36" - 60" Medium Span' },
      { id: '60" - 96"', label: '60" - 96" Large Span' },
      { id: '96"+ Custom', label: '96"+ Heavy Custom' }
    ]
  },
  {
    id: 'compliance',
    title: 'STANDARDS & COMPLIANCE',
    options: [
      { id: 'DOT Approved', label: 'DOT Approved' },
      { id: 'AASHTO M306', label: 'AASHTO M306' },
      { id: 'ASTM C478', label: 'ASTM C478' },
      { id: 'Buy America Compliant', label: 'Buy America Compliant' }
    ]
  },
  {
    id: 'priceRange',
    title: 'PRICE RANGE',
    options: [
      { id: 'low', label: 'Under $2,000' },
      { id: 'mid', label: '$2,000 - $4,500' },
      { id: 'high', label: '$4,500 - $7,000' },
      { id: 'ultra', label: '$7,000+' }
    ]
  }
];

const ProductList = ({ id = 'product-catalog' }) => {
  const { category: paramCategory } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryCategory = paramCategory || searchParams.get('category') || 'all';

  // Active Category state synced with URL/route
  const [currentCategory, setCurrentCategory] = useState(queryCategory);

  useEffect(() => {
    if (queryCategory) {
      setCurrentCategory(queryCategory);
    }
  }, [queryCategory]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [queryCategory]);

  // Sub-tabs in "Shop Precast"
  const [activeTab, setActiveTab] = useState('category');

  // Sort state
  const [sortBy, setSortBy] = useState('popular');

  // Quick In-Stock filter
  const [onlyInStock, setOnlyInStock] = useState(false);

  // Accordion open/close states
  const [openAccordions, setOpenAccordions] = useState({
    collections: true,
    loadRating: true,
    moldType: true,
    materials: true,
    approxSize: false,
    compliance: false,
    priceRange: false
  });

  // Selected filters in sidebar
  const [selectedFilters, setSelectedFilters] = useState({
    loadRating: [],
    moldType: [],
    materials: [],
    approxSize: [],
    compliance: [],
    priceRange: []
  });

  // RFQ Modal State
  const [rfqProduct, setRfqProduct] = useState(null);
  const [rfqSubmitted, setRfqSubmitted] = useState(false);
  const [rfqEmail, setRfqEmail] = useState('');
  const [rfqNotes, setRfqNotes] = useState('');

  // Compared products
  const [comparedIds, setComparedIds] = useState([]);

  // Toggle Accordions
  const toggleAccordion = (secId) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [secId]: !prev[secId]
    }));
  };

  // Toggle filter checkbox
  const handleCheckboxChange = (sectionId, optionId) => {
    setSelectedFilters((prev) => {
      const currentList = prev[sectionId] || [];
      const updatedList = currentList.includes(optionId)
        ? currentList.filter((item) => item !== optionId)
        : [...currentList, optionId];
      return {
        ...prev,
        [sectionId]: updatedList
      };
    });
  };

  // Select category handler
  const handleCategorySelect = (catId) => {
    setCurrentCategory(catId);
    const nextParams = new URLSearchParams(searchParams);
    if (catId === 'all') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', catId);
    }
    setSearchParams(nextParams);
  };

  // Reset all filters
  const resetAllFilters = () => {
    handleCategorySelect('all');
    setOnlyInStock(false);
    setSelectedFilters({
      loadRating: [],
      moldType: [],
      materials: [],
      approxSize: [],
      compliance: [],
      priceRange: []
    });
  };

  // Toggle compare
  const toggleCompare = (pId) => {
    setComparedIds((prev) =>
      prev.includes(pId) ? prev.filter((id) => id !== pId) : [...prev, pId]
    );
  };

  // Filter & Sort Pipeline
  const filteredProducts = useMemo(() => {
    return PRODUCTS_MASTER.filter((prod) => {
      // 1. Category Filter
      if (currentCategory !== 'all' && prod.category !== currentCategory) {
        return false;
      }

      // 2. In Stock filter
      if (onlyInStock && !prod.inStock) {
        return false;
      }

      // 3. Load Rating
      if (
        selectedFilters.loadRating.length > 0 &&
        !selectedFilters.loadRating.includes(prod.loadRating)
      ) {
        return false;
      }

      // 4. Mold Type
      if (
        selectedFilters.moldType.length > 0 &&
        !selectedFilters.moldType.includes(prod.moldType)
      ) {
        return false;
      }

      // 5. Materials
      if (
        selectedFilters.materials.length > 0 &&
        !selectedFilters.materials.includes(prod.material)
      ) {
        return false;
      }

      // 6. Approx Size
      if (
        selectedFilters.approxSize.length > 0 &&
        !selectedFilters.approxSize.includes(prod.approxSize)
      ) {
        return false;
      }

      // 7. Compliance
      if (
        selectedFilters.compliance.length > 0 &&
        !selectedFilters.compliance.includes(prod.compliance)
      ) {
        return false;
      }

      // 8. Price Range
      if (
        selectedFilters.priceRange.length > 0 &&
        !selectedFilters.priceRange.includes(prod.priceRangeId)
      ) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name-asc') return a.title.localeCompare(b.title);
      if (sortBy === 'rating') return b.ratingScore - a.ratingScore;
      // default: popular / reviews count
      return b.reviewsCount - a.reviewsCount;
    });
  }, [currentCategory, onlyInStock, selectedFilters, sortBy]);

  // Handle RFQ Submit
  const handleRfqSubmit = (e) => {
    e.preventDefault();
    setRfqSubmitted(true);
    setTimeout(() => {
      setRfqProduct(null);
      setRfqSubmitted(false);
      setRfqEmail('');
      setRfqNotes('');
    }, 2000);
  };

  const activeCategoryTitle = useMemo(() => {
    const found = CATEGORY_DEFINITIONS.find((c) => c.id === currentCategory);
    return found ? found.label : 'All Precast Products';
  }, [currentCategory]);

  return (
    <div className="product-page-wrapper">
      <Header />
      <main>
        <section id={id} className="product-catalog-section" aria-label="Precast Product Catalog">
          <div className="container-fluid px-3 px-md-4 px-lg-5">
            
            {/* TOP BREADCRUMB & HUB STATUS BAR */}
            <div className="product-top-bar">
              <div className="product-breadcrumbs">
                <Link to="/">Home</Link>
                <span>›</span>
                <Link to="/product-list" onClick={() => handleCategorySelect('all')}>
                  Products
                </Link>
                <span>›</span>
                <span className="active">{activeCategoryTitle}</span>
              </div>

          <div className="product-hub-status">
            <label className="product-hub-checkbox">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
              />
              <span>Shop items in stock now at National Precast Hub</span>
            </label>
            <span
              className="product-hub-change"
              onClick={() => alert('Connected Facility: PEG Foundry & Fabrication Hub - Ohio Plant')}
            >
              Change Facility
            </span>
          </div>
        </div>

        {/* TOP INSPIRATION SHOWCASE (Matching Screenshot 1) */}
        <div className="inspiration-showcase-title">
          EXPLORE PRECAST MOLDS &amp; SYSTEMS
        </div>

        <div className="inspiration-grid">
          {/* Left Large Showcase */}
          <div className="inspiration-card-large">
            <img
              src="/molds/c1.png"
              alt="Precast Inspiration Showcase"
              className="inspiration-card-img"
            />
            <div className="inspiration-card-overlay">
              <span className="inspiration-kicker">PRECISION STEEL FORMWORK &amp; DIES</span>
              <h3 className="inspiration-card-headline">
                VIEW OUR PRECAST ENGINEERING INSPIRATION GALLERY
              </h3>
            </div>
          </div>

          {/* Right Two Stacked Showcase Cards */}
          <div className="inspiration-stack">
            <div className="inspiration-card-small">
              <img
                src="/molds/c2.png"
                alt="Modular Utility Vaults"
                className="inspiration-card-img"
              />
              <div className="inspiration-card-overlay-small">
                <h4 className="inspiration-card-headline-sm">
                  DISCOVER MODULAR UTILITY VAULTS &amp; LINERS
                </h4>
              </div>
            </div>

            <div className="inspiration-card-small">
              <img
                src="/molds/t1.png"
                alt="Precast Specification Guide"
                className="inspiration-card-img"
              />
              <div className="inspiration-card-overlay-small">
                <h4 className="inspiration-card-headline-sm">
                  READ: PRECAST ENGINEERING &amp; CASTING SPECIFICATION GUIDE
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* SHOP PRECAST SYSTEMS (Tabs & Quick Visual Pills) */}
        <div className="shop-tabs-section">
          <h2 className="shop-tabs-header">SHOP PRECAST SYSTEMS</h2>

          {/* Horizontal Nav Tabs */}
          <div className="shop-category-tabs">
            <button
              type="button"
              className={`shop-tab-btn ${activeTab === 'category' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('category')}
            >
              Shop Category
            </button>
            <button
              type="button"
              className={`shop-tab-btn ${activeTab === 'rating' ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTab('rating');
                toggleAccordion('loadRating');
              }}
            >
              Shop Load Rating
            </button>
            <button
              type="button"
              className={`shop-tab-btn ${activeTab === 'moldType' ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTab('moldType');
                toggleAccordion('moldType');
              }}
            >
              Shop Mold Type
            </button>
            <button
              type="button"
              className={`shop-tab-btn ${activeTab === 'material' ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTab('material');
                toggleAccordion('materials');
              }}
            >
              Shop Material
            </button>
            <button
              type="button"
              className={`shop-tab-btn ${activeTab === 'compliance' ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTab('compliance');
                toggleAccordion('compliance');
              }}
            >
              Shop Compliance
            </button>
          </div>

          {/* Quick Visual Category Pills / Thumbnails (Matching Screenshot 1 & 2) */}
          <div className="category-thumbnails-row">
            {CATEGORY_DEFINITIONS.slice(1).map((cat) => {
              const isSelected = currentCategory === cat.id;
              return (
                <div
                  key={cat.id}
                  className={`category-thumbnail-card ${isSelected ? 'is-active' : ''}`}
                  onClick={() => handleCategorySelect(isSelected ? 'all' : cat.id)}
                  title={`View ${cat.label}`}
                >
                  <div className="category-thumbnail-media">
                    <img
                      src={cat.img}
                      alt={cat.label}
                      className="category-thumbnail-img"
                    />
                  </div>
                  <h5 className="category-thumbnail-title">{cat.label}</h5>
                </div>
              );
            })}
          </div>
        </div>

        {/* MAIN CATALOG WORKSPACE: LEFT FILTER SIDEBAR + RIGHT 4-COL GRID */}
        <div className="catalog-main-layout">
          
          {/* LEFT SIDEBAR FILTERS */}
          <aside className="catalog-filter-sidebar" aria-label="Product Filters">
            <div className="filter-sidebar-header">
              <span>FILTER BY</span>
              {(currentCategory !== 'all' ||
                onlyInStock ||
                Object.values(selectedFilters).some((arr) => arr.length > 0)) && (
                <button
                  type="button"
                  className="filter-reset-link"
                  onClick={resetAllFilters}
                >
                  RESET ALL
                </button>
              )}
            </div>

            {/* In-Stock Quick Checkbox */}
            <div className="filter-quick-stock">
              <label className="filter-option-label fw-bold">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                />
                <span>In-Stock / Ready to Ship</span>
              </label>
            </div>

            {/* TOP COLLECTIONS / CATEGORIES */}
            <div className="filter-accordion-item">
              <button
                type="button"
                className="filter-accordion-toggle"
                onClick={() => toggleAccordion('collections')}
              >
                <span>TOP COLLECTIONS</span>
                <span
                  className={`filter-accordion-chevron ${
                    openAccordions.collections ? 'is-open' : ''
                  }`}
                >
                  ▼
                </span>
              </button>

              {openAccordions.collections && (
                <div className="filter-accordion-body">
                  <label className="filter-option-label">
                    <input
                      type="checkbox"
                      checked={currentCategory === 'all'}
                      onChange={() => handleCategorySelect('all')}
                    />
                    <span>All Collections ({PRODUCTS_MASTER.length})</span>
                  </label>
                  {CATEGORY_DEFINITIONS.slice(1).map((cat) => (
                    <label key={cat.id} className="filter-option-label">
                      <input
                        type="checkbox"
                        checked={currentCategory === cat.id}
                        onChange={() =>
                          handleCategorySelect(currentCategory === cat.id ? 'all' : cat.id)
                        }
                      />
                      <span>{cat.label}</span>
                      <span className="filter-count-badge">
                        ({PRODUCTS_MASTER.filter((p) => p.category === cat.id).length})
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* DYNAMIC FILTER ACCORDIONS */}
            {FILTER_ACCORDION_SECTIONS.slice(1).map((sec) => (
              <div key={sec.id} className="filter-accordion-item">
                <button
                  type="button"
                  className="filter-accordion-toggle"
                  onClick={() => toggleAccordion(sec.id)}
                >
                  <span>{sec.title}</span>
                  <span
                    className={`filter-accordion-chevron ${
                      openAccordions[sec.id] ? 'is-open' : ''
                    }`}
                  >
                    ▼
                  </span>
                </button>

                {openAccordions[sec.id] && (
                  <div className="filter-accordion-body">
                    {sec.options.map((opt) => {
                      const isChecked = (selectedFilters[sec.id] || []).includes(opt.id);
                      return (
                        <label key={opt.id} className="filter-option-label">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleCheckboxChange(sec.id, opt.id)}
                          />
                          <span>{opt.label}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </aside>

          {/* RIGHT PRODUCT GRID CONTAINER */}
          <main className="catalog-products-pane">
            
            {/* RESULTS HEADER & SORT BAR */}
            <div className="catalog-results-header">
              <div className="catalog-count-text">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'PRODUCT' : 'PRODUCTS'} FOUND
                {currentCategory !== 'all' && (
                  <span className="text-secondary ms-2 fw-normal" style={{ fontSize: '0.85rem' }}>
                    in {activeCategoryTitle}
                  </span>
                )}
              </div>

              <div className="catalog-controls">
                <div className="catalog-sort-group">
                  <label htmlFor="product-sort-select">Sort by:</label>
                  <select
                    id="product-sort-select"
                    className="catalog-sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="popular">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name-asc">Product Name (A-Z)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* ACTIVE CHIPS (IF ANY FILTER SELECTED) */}
            {(currentCategory !== 'all' ||
              onlyInStock ||
              Object.values(selectedFilters).some((arr) => arr.length > 0)) && (
              <div className="catalog-active-chips">
                {currentCategory !== 'all' && (
                  <span className="catalog-chip">
                    Category: {activeCategoryTitle}
                    <button
                      type="button"
                      className="catalog-chip-remove"
                      onClick={() => handleCategorySelect('all')}
                    >
                      ×
                    </button>
                  </span>
                )}
                {onlyInStock && (
                  <span className="catalog-chip">
                    In Stock Only
                    <button
                      type="button"
                      className="catalog-chip-remove"
                      onClick={() => setOnlyInStock(false)}
                    >
                      ×
                    </button>
                  </span>
                )}
                {Object.entries(selectedFilters).map(([secKey, items]) =>
                  items.map((optVal) => (
                    <span key={`${secKey}-${optVal}`} className="catalog-chip">
                      {optVal}
                      <button
                        type="button"
                        className="catalog-chip-remove"
                        onClick={() => handleCheckboxChange(secKey, optVal)}
                      >
                        ×
                      </button>
                    </span>
                  ))
                )}
              </div>
            )}

            {/* PRODUCT CARDS (4-COL GRID) */}
            {filteredProducts.length === 0 ? (
              <div className="catalog-empty-state">
                <h3 className="catalog-empty-title">No Matching Formwork Found</h3>
                <p className="catalog-empty-text">
                  Try clearing some filter criteria or switch back to All Products to view our full
                  inventory of precast molds.
                </p>
                <button
                  type="button"
                  className="catalog-empty-btn"
                  onClick={resetAllFilters}
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="catalog-products-grid">
                {filteredProducts.map((product) => {
                  const isCompared = comparedIds.includes(product.id);
                  return (
                    <div key={product.id} className="product-card">
                      {/* Media Container */}
                      <div className="product-card-media">
                        <img
                          src={product.img}
                          alt={product.title}
                          className="product-card-img"
                        />
                        <div className="product-card-badges">
                          <span className="product-badge-navy">{product.loadRating}</span>
                          {product.inStock && (
                            <span className="product-badge-red">READY TO SHIP</span>
                          )}
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="product-card-body">
                        <div className="product-card-brand">{product.brand}</div>
                        <h4 className="product-card-title" title={product.title}>
                          {product.title}
                        </h4>

                        {/* Pricing */}
                        <div className="product-card-pricing">
                          <span className="product-card-price">
                            ${product.price.toLocaleString()}
                          </span>
                          <span className="product-card-unit">{product.priceUnit}</span>
                        </div>

                        {/* Specs */}
                        <div className="product-card-specs">
                          <div className="product-spec-row">
                            <span className="product-spec-label">Size:</span>
                            <span className="product-spec-val">{product.size}</span>
                          </div>
                          <div className="product-spec-row">
                            <span className="product-spec-label">Core:</span>
                            <span className="product-spec-val">{product.moldType}</span>
                          </div>
                          <div className="product-spec-row">
                            <span className="product-spec-label">Spec:</span>
                            <span className="product-spec-val">{product.compliance}</span>
                          </div>
                        </div>

                        {/* Bottom Actions */}
                        <div className="product-card-actions">
                          <label className="product-compare-checkbox">
                            <input
                              type="checkbox"
                              checked={isCompared}
                              onChange={() => toggleCompare(product.id)}
                            />
                            <span>Compare</span>
                          </label>

                          <button
                            type="button"
                            className="product-rfq-btn"
                            onClick={() => setRfqProduct(product)}
                          >
                            + Add to RFQ
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>

        {/* RFQ MODAL */}
        {rfqProduct && (
          <div
            className="rfq-modal-backdrop"
            onClick={() => setRfqProduct(null)}
          >
            <div
              className="rfq-modal-box"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="rfq-modal-close"
                onClick={() => setRfqProduct(null)}
              >
                ×
              </button>

              <h3 className="rfq-modal-title">Request Precast Engineering RFQ</h3>
              <p className="rfq-modal-sub">
                Submitting quote request for: <strong>{rfqProduct.title}</strong> ({rfqProduct.size})
              </p>

              {rfqSubmitted ? (
                <div className="alert alert-success fw-bold text-center">
                  Thank you! Your quote request has been transmitted to our engineering desk. A specialist will follow up shortly.
                </div>
              ) : (
                <form className="rfq-modal-form" onSubmit={handleRfqSubmit}>
                  <div>
                    <label className="form-label fw-bold small text-muted">YOUR WORK EMAIL</label>
                    <input
                      type="email"
                      required
                      placeholder="engineer@precastplant.com"
                      className="rfq-input"
                      value={rfqEmail}
                      onChange={(e) => setRfqEmail(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="form-label fw-bold small text-muted">PROJECT NOTES &amp; QUANTITY</label>
                    <textarea
                      rows="3"
                      placeholder="Estimated pour schedule, delivery ZIP code, special draft angle specs..."
                      className="rfq-input"
                      value={rfqNotes}
                      onChange={(e) => setRfqNotes(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="rfq-submit-btn">
                    Submit Quote Request
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

          </div>
        </section>
        <Section5 />
      </main>
    </div>
  );
};

export default ProductList;
