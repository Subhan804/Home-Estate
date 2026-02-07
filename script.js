const searchBtn = document.querySelector('.search-btn');
const searchOverlay = document.querySelector('.search-overlay');
const closeSearch = document.querySelector('.close-search');

searchBtn.addEventListener('click', () => {
  searchOverlay.classList.add('active');
});

closeSearch.addEventListener('click', () => {
  searchOverlay.classList.remove('active');
});

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

toggle.onclick = () => {
  nav.classList.toggle('active');
};

// Your Home & Savings + navbar annimation
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.querySelector('.navbar').classList.add('animate-in');
    document.querySelector('.hero-info').classList.add('animate-in');
    document.querySelector('.floating-card').classList.add('animate-in');
  }, 200);
});

// into Works of Art Projects Completed
// 120+ 15 

document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero-section1');
  const stats = document.querySelectorAll('.stat');

  /* Smooth counter */
  function animateNumber(el, target) {
    let start = 0;
    const duration = 1800;
    const startTime = performance.now();

    function update(currentTime) {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      el.textContent = Math.floor(eased * target) + '+';

      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {

        /* Hero reveal */
        if (entry.target === hero) {
          hero.classList.add('animate-in');
        }

        /* Stats reveal */
        if (entry.target.classList.contains('stat')) {
          const number = entry.target.querySelector('.stat-number');
          const target = parseInt(number.textContent.replace('+', ''));
          entry.target.classList.add('animate-in');   // show card
          number.classList.add('animate-in');         // show number
          animateNumber(number, target);
        }

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.25
  });

  observer.observe(hero);
  stats.forEach(stat => observer.observe(stat));
});



// secroll animatte Featured Projects
document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.section-header');
  const title = header.querySelector('h2');
  const span = header.querySelector('h2 span');
  const subtitle = header.querySelector('.section-subtitle');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        title.classList.add('animate-in');
        span.classList.add('animate-in');
        subtitle.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: [0.6]   // 🔥 must be 60% visible
  });

  observer.observe(header);
});

// PROPERTY LISTINGS SECTION
document.addEventListener('DOMContentLoaded', () => {
  // Animation observer for the header
  const wrap = document.querySelector('.prop-glass-wrap');
  const title = wrap.querySelector('.prop-title');
  const highlight = wrap.querySelector('.prop-title-highlight');
  const subtext = wrap.querySelector('.prop-subtext');

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        title.classList.add('prop-animate');
        highlight.classList.add('prop-animate');
        subtext.classList.add('prop-animate');
        observer.unobserve(wrap);
      }
    },
    {
      threshold: 0.6
    }
  );

  observer.observe(wrap);
});


// Properties data


// Property data with enhanced descriptions and additional images
const properties = [
  {
    id: 1,
    name: "Modern Villa with Ocean View",
    type: "villa",
    price: 1250000,
    location: "Malibu, CA",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3200,
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    status: "sale",
    amenities: ["pool", "garage", "garden", "security"],
    description: "Experience luxury coastal living in this stunning modern villa with breathtaking ocean views. This architectural masterpiece features floor-to-ceiling windows that flood the interior with natural light and showcase panoramic views of the Pacific Ocean.",
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 2,
    name: "Luxury Downtown Apartment",
    type: "apartment",
    price: 750000,
    location: "New York, NY",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1800,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    status: "sale",
    amenities: ["security", "garage", "gym"],
    description: "Live in the heart of Manhattan in this sophisticated luxury apartment. Featuring high ceilings, hardwood floors, and floor-to-ceiling windows with stunning city views. The chef's kitchen includes marble countertops, custom cabinetry, and premium stainless steel appliances. The spacious primary bedroom has a walk-in closet and an en-suite bathroom with a soaking tub and separate shower. Building amenities include 24/7 doorman, fitness center, resident lounge, and rooftop terrace with panoramic views of the city skyline.",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 3,
    name: "Suburban Family House",
    type: "house",
    price: 650000,
    location: "Austin, TX",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2400,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    status: "sale",
    amenities: ["garden", "garage", "fireplace"],
    description: "Welcome to this charming suburban family home perfect for comfortable living. This beautifully maintained property features an open floor plan with abundant natural light, a cozy fireplace in the living room, and a recently renovated kitchen with quartz countertops and stainless steel appliances.",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 4,
    name: "Beachfront Luxury Villa",
    type: "villa",
    price: 2850000,
    location: "Miami, FL",
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4500,
    image: "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    status: "sale",
    amenities: ["pool", "garage", "garden", "security", "beach-access"],
    description: "Indulge in the ultimate beachfront lifestyle in this spectacular luxury villa. Direct beach access from your private garden leads to pristine white sands and crystal-clear waters. The property features an infinity pool overlooking the ocean, an outdoor kitchen and entertainment area, and multiple terraces for enjoying breathtaking sunrises and sunsets. Inside, soaring ceilings",
    images: [
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 5,
    name: "Modern City Condo",
    type: "condo",
    price: 550000,
    location: "Chicago, IL",
    bedrooms: 1,
    bathrooms: 1,
    sqft: 1200,
    image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    status: "rent",
    amenities: ["security", "gym", "rooftop"],
    description: "Experience urban living at its finest in this sleek and modern condo in the heart of Chicago. This stylish residence features an open concept layout with floor-to-ceiling windows offering stunning city views, wide-plank hardwood floors, and custom lighting throughout. The kitchen is equipped with quartz countertops, a waterfall island, and high-end stainless steel appliances.",
    images: [
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 6,
    name: "Mountain View Cabin",
    type: "house",
    price: 420000,
    location: "Denver, CO",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2100,
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    status: "sale",
    amenities: ["garden", "fireplace", "mountain-view"],
    description: "Escape to the mountains in this charming rustic cabin with breathtaking views of the Rocky Mountains. This cozy retreat features a stone fireplace that serves as the heart of the open living area, exposed wooden beams, and large windows that frame the stunning mountain scenery. The kitchen has been updated with modern appliances while maintaining its rustic charm.",
    images: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 7,
    name: "Penthouse with Rooftop",
    type: "apartment",
    price: 3200000,
    location: "Los Angeles, CA",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3800,
    image: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    status: "sale",
    amenities: ["pool", "security", "rooftop", "concierge"],
    description: "Live the ultimate luxury lifestyle in this spectacular penthouse with a private rooftop terrace offering 360-degree views of Los Angeles. This architectural masterpiece features soaring ceilings, walls of glass, and custom finishes throughout. The grand living area opens to a chef's kitchen with top-of-the-line appliances, custom cabinetry, and a massive center island.",
    images: [
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 8,
    name: "Lakeside Cottage",
    type: "house",
    price: 780000,
    location: "Seattle, WA",
    bedrooms: 2,
    bathrooms: 1,
    sqft: 1600,
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    status: "sale",
    amenities: ["garden", "lake-access", "dock"],
    description: "Discover tranquility in this charming lakeside cottage nestled on the shores of Lake Washington. This picture-perfect home features a welcoming front porch, hardwood floors throughout, and a cozy stone fireplace. The bright kitchen opens to a dining area with sliding glass doors that lead to a spacious deck overlooking the water. Spend your days fishing from your private dock",
    images: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 10,
    name: "Suburban Townhouse",
    type: "house",
    price: 520000,
    location: "Atlanta, GA",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2200,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    status: "rent",
    amenities: ["garage", "community-pool", "park"],
    description: "Welcome to this beautifully maintained townhouse in a desirable Atlanta neighborhood. This move-in ready home features an open concept main level with hardwood floors, a gourmet kitchen with granite countertops and stainless steel appliances, and a spacious living area that opens to a private patio perfect for outdoor dining. Upstairs, you'll find three generously sized bedrooms including a primary suite with a walk-in closet and en-suite bathroom. ",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 11,
    name: "Modern Beach Villa",
    type: "villa",
    price: 1850000,
    location: "San Diego, CA",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3400,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    status: "sale",
    amenities: ["pool", "garage", "garden", "outdoor-kitchen", "beach-access"],
    description: "Experience the ultimate Southern California lifestyle in this stunning modern beach villa just steps from the sand. This architectural masterpiece features an open floor plan with walls of glass that blur the lines between indoor and outdoor living.",
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
];

// DOM elements - Initialize AFTER DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
  const propertiesGrid = document.getElementById('propertiesGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const sortSelect = document.getElementById('sortSelect');
  const advancedFilterBtn = document.getElementById('advancedFilterBtn');
  const modalOverlay = document.getElementById('modalOverlay');
  const closeModal = document.getElementById('closeModal');
  const resetFiltersBtn = document.getElementById('resetFilters');
  const applyFiltersBtn = document.getElementById('applyFilters');
  const priceRange = document.getElementById('priceRange');
  const sqftRange = document.getElementById('sqftRange');
  const selectedPrice = document.getElementById('selectedPrice');
  const selectedSqft = document.getElementById('selectedSqft');
  const resultsCount = document.getElementById('resultsCount');

  // Property Detail Modal elements
  const propertyDetailModal = document.getElementById('propertyDetailModal');
  const closePropertyModal = document.getElementById('closePropertyModal');
  const mainPropertyImage = document.getElementById('mainPropertyImage');
  const propertyDetailType = document.getElementById('propertyDetailType');
  const propertyDetailName = document.getElementById('propertyDetailName');
  const propertyDetailLocation = document.getElementById('propertyDetailLocation');
  const propertyDetailPrice = document.getElementById('propertyDetailPrice');
  const propertyDetailBedrooms = document.getElementById('propertyDetailBedrooms');
  const propertyDetailBathrooms = document.getElementById('propertyDetailBathrooms');
  const propertyDetailSqft = document.getElementById('propertyDetailSqft');
  const propertyDetailDescription = document.getElementById('propertyDetailDescription');
  const propertyDetailAmenities = document.getElementById('propertyDetailAmenities');
  const thumbnails = document.querySelectorAll('.thumbnail');

  // Filter and sort state
  let currentFilter = 'all';
  let currentSort = 'price-low';
  let advancedFilters = {
    minPrice: 100000,
    minSqft: 500,
    bedrooms: [1, 2, 3],
    types: ['house', 'apartment', 'villa', 'condo'],
    status: 'all',
    amenities: []
  };

  // Initialize properties display
  function initProperties() {
    renderProperties();

    // Add event listeners to filter buttons
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update filter and re-render
        currentFilter = btn.dataset.filter;
        renderProperties();
      });
    });

    // Add event listener to sort select
    sortSelect.addEventListener('change', () => {
      currentSort = sortSelect.value;
      renderProperties();
    });

    // Add event listeners for advanced filter modal
    advancedFilterBtn.addEventListener('click', () => {
      modalOverlay.classList.add('active');
    });

    closeModal.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });

    // Price range slider
    priceRange.addEventListener('input', () => {
      const price = parseInt(priceRange.value);
      selectedPrice.textContent = `$${price.toLocaleString()}`;
    });

    // Square footage slider
    sqftRange.addEventListener('input', () => {
      const sqft = parseInt(sqftRange.value);
      selectedSqft.textContent = `${sqft.toLocaleString()} sqft`;
    });

    // Reset filters
    resetFiltersBtn.addEventListener('click', resetAdvancedFilters);

    // Apply filters
    applyFiltersBtn.addEventListener('click', () => {
      updateAdvancedFilters();
      renderProperties();
      modalOverlay.classList.remove('active');
    });

    // Property detail modal close button
    closePropertyModal.addEventListener('click', () => {
      propertyDetailModal.classList.remove('active');
    });

    // Close property modal when clicking outside
    propertyDetailModal.parentElement.addEventListener('click', (e) => {
      if (e.target === propertyDetailModal.parentElement) {
        propertyDetailModal.classList.remove('active');
      }
    });

    // Thumbnail click event
    thumbnails.forEach(thumbnail => {
      thumbnail.addEventListener('click', function () {
        // Update active thumbnail
        thumbnails.forEach(t => t.classList.remove('active'));
        this.classList.add('active');

        // Update main image
        mainPropertyImage.src = this.dataset.src;
      });
    });
  }

  // Render properties based on current filters and sort
  function renderProperties() {
    // Filter properties
    let filteredProperties = properties.filter(property => {
      // Type filter
      if (currentFilter !== 'all' && property.type !== currentFilter) {
        return false;
      }

      // Advanced filters
      if (property.price < advancedFilters.minPrice) return false;
      if (property.sqft < advancedFilters.minSqft) return false;

      if (!advancedFilters.types.includes(property.type)) return false;

      if (advancedFilters.status !== 'all' && property.status !== advancedFilters.status) return false;

      if (advancedFilters.bedrooms.length > 0) {
        const bedrooms = property.bedrooms >= 4 ? 4 : property.bedrooms;
        if (!advancedFilters.bedrooms.includes(bedrooms)) return false;
      }

      if (advancedFilters.amenities.length > 0) {
        const hasAllAmenities = advancedFilters.amenities.every(amenity =>
          property.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }

      return true;
    });

    // Sort properties
    filteredProperties.sort((a, b) => {
      switch (currentSort) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'newest':
          return b.id - a.id;
        case 'bedrooms':
          return b.bedrooms - a.bedrooms;
        case 'bathrooms':
          return b.bathrooms - a.bathrooms;
        default:
          return 0;
      }
    });

    // Update results count
    resultsCount.textContent = filteredProperties.length;

    // Clear the grid
    propertiesGrid.innerHTML = '';

    // Render each property
    filteredProperties.forEach(property => {
      const propertyCard = createPropertyCard(property);
      propertiesGrid.appendChild(propertyCard);
    });

    // If no properties match the filters
    if (filteredProperties.length === 0) {
      propertiesGrid.innerHTML = `
                  <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
                      <i class="fas fa-search" style="font-size: 3rem; color: #ccc; margin-bottom: 20px;"></i>
                      <h3 style="color: #666; margin-bottom: 10px; font-size: 1.8rem;">No properties found</h3>
                      <p style="color: #888; font-size: 1.1rem;">Try adjusting your filters to find more properties.</p>
                  </div>
              `;
    }
  }

  // Create a property card element
  function createPropertyCard(property) {
    const card = document.createElement('div');
    card.className = 'property-card';

    const typeLabel = property.type.charAt(0).toUpperCase() + property.type.slice(1);
    const formattedPrice = property.price.toLocaleString();
    const pricePeriod = property.status === 'rent' ? '' : '';
    const statusBadge = property.status === 'rent' ? 'For Rent' : 'For Sale';

    card.innerHTML = `
              <div class="property-badge">${statusBadge}</div>
              <img src="${property.image}" alt="${property.name}" class="property-image">
              <div class="property-info">
                  <span class="property-type">${typeLabel}</span>
                  <h3 class="property-name">${property.name}</h3>
                  <div class="property-location">
                      <i class="fas fa-map-marker-alt"></i>
                      <span>${property.location}</span>
                  </div>
                  <div class="property-features">
                      <div class="feature">
                          <i class="fas fa-bed"></i>
                          <span class="feature-value">${property.bedrooms}</span>
                          <span class="feature-label">Beds</span>
                      </div>
                      <div class="feature">
                          <i class="fas fa-bath"></i>
                          <span class="feature-value">${property.bathrooms}</span>
                          <span class="feature-label">Baths</span>
                      </div>
                      <div class="feature">
                          <i class="fas fa-vector-square"></i>
                          <span class="feature-value">${property.sqft.toLocaleString()}</span>
                          <span class="feature-label">Sq Ft</span>
                      </div>
                  </div>
                  <div class="property-footer">
                      <div class="property-price">
                          $${formattedPrice}<span>${pricePeriod}</span>
                      </div>
                      <button class="view-details-btn" data-id="${property.id}">
                          <i class="fas fa-eye"></i> View 
                      </button>
                  </div>
              </div>
          `;

    // Add click event to view details button
    const viewDetailsBtn = card.querySelector('.view-details-btn');
    viewDetailsBtn.addEventListener('click', () => {
      showPropertyDetails(property.id);
    });

    return card;
  }

  // Show property details modal
  function showPropertyDetails(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;

    // Update modal content
    propertyDetailType.textContent = property.type.charAt(0).toUpperCase() + property.type.slice(1);
    propertyDetailName.textContent = property.name;
    propertyDetailLocation.textContent = property.location;
    propertyDetailPrice.textContent = `$${property.price.toLocaleString()} ${property.status === 'rent' ? '/ month' : ''}`;
    propertyDetailBedrooms.textContent = property.bedrooms;
    propertyDetailBathrooms.textContent = property.bathrooms;
    propertyDetailSqft.textContent = property.sqft.toLocaleString();
    propertyDetailDescription.textContent = property.description;

    // Update amenities
    propertyDetailAmenities.innerHTML = '';
    const amenityMap = {
      'pool': 'Swimming Pool',
      'garage': 'Garage',
      'garden': 'Garden',
      'security': '24/7 Security',
      'gym': 'Fitness Center',
      'fireplace': 'Fireplace',
      'beach-access': 'Beach Access',
      'mountain-view': 'Mountain View',
      'rooftop': 'Rooftop Terrace',
      'concierge': 'Concierge Service',
      'lake-access': 'Lake Access',
      'dock': 'Private Dock',
      'community-pool': 'Community Pool',
      'park': 'Near Park',
      'bike-storage': 'Bike Storage',
      'outdoor-kitchen': 'Outdoor Kitchen'
    };

    property.amenities.forEach(amenity => {
      const amenityName = amenityMap[amenity] || amenity.charAt(0).toUpperCase() + amenity.slice(1);
      const amenityItem = document.createElement('div');
      amenityItem.className = 'amenity-item';
      amenityItem.innerHTML = `
                  <i class="fas fa-check-circle"></i>
                  <span>${amenityName}</span>
              `;
      propertyDetailAmenities.appendChild(amenityItem);
    });

    // Update images
    mainPropertyImage.src = property.images[0];
    const thumbnailElements = document.querySelectorAll('.thumbnail');
    thumbnailElements.forEach((thumbnail, index) => {
      if (property.images[index]) {
        thumbnail.src = property.images[index];
        thumbnail.dataset.src = property.images[index];
        if (index === 0) {
          thumbnail.classList.add('active');
        } else {
          thumbnail.classList.remove('active');
        }
      }
    });

    // Show modal
    propertyDetailModal.classList.add('active');
  }

  // Update advanced filters from modal inputs
  function updateAdvancedFilters() {
    // Get selected bedrooms
    const bedroomCheckboxes = document.querySelectorAll('input[name="bedrooms"]:checked');
    advancedFilters.bedrooms = Array.from(bedroomCheckboxes).map(cb => parseInt(cb.value));

    // Get selected property types
    const typeCheckboxes = document.querySelectorAll('input[name="type"]:checked');
    advancedFilters.types = Array.from(typeCheckboxes).map(cb => cb.value);

    // Get selected status
    const statusRadio = document.querySelector('input[name="status"]:checked');
    advancedFilters.status = statusRadio.value;

    // Get selected amenities
    const amenityCheckboxes = document.querySelectorAll('input[name="amenities"]:checked');
    advancedFilters.amenities = Array.from(amenityCheckboxes).map(cb => cb.value);

    // Update price and sqft from sliders
    advancedFilters.minPrice = parseInt(priceRange.value);
    advancedFilters.minSqft = parseInt(sqftRange.value);
  }

  // Reset advanced filters
  function resetAdvancedFilters() {
    // Reset sliders
    priceRange.value = 100000;
    selectedPrice.textContent = '$100,000';

    sqftRange.value = 500;
    selectedSqft.textContent = '500 sqft';

    // Reset checkboxes
    const allBedroomCheckboxes = document.querySelectorAll('input[name="bedrooms"]');
    allBedroomCheckboxes.forEach(cb => {
      if (['1', '2', '3'].includes(cb.value)) {
        cb.checked = true;
      } else {
        cb.checked = false;
      }
    });

    const allTypeCheckboxes = document.querySelectorAll('input[name="type"]');
    allTypeCheckboxes.forEach(cb => cb.checked = true);

    const allAmenityCheckboxes = document.querySelectorAll('input[name="amenities"]');
    allAmenityCheckboxes.forEach(cb => cb.checked = false);

    // Reset radio buttons
    const allStatusRadio = document.querySelectorAll('input[name="status"]');
    allStatusRadio.forEach(rb => {
      rb.checked = rb.value === 'all';
    });

    // Update advanced filters object
    advancedFilters = {
      minPrice: 100000,
      minSqft: 500,
      bedrooms: [1, 2, 3],
      types: ['house', 'apartment', 'villa', 'condo'],
      status: 'all',
      amenities: []
    };

    // Also reset the main filter to "all"
    filterBtns.forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.filter === 'all') {
        btn.classList.add('active');
      }
    });
    currentFilter = 'all';

    // Reset sort to default
    sortSelect.value = 'price-low';
    currentSort = 'price-low';

    // Re-render properties
    renderProperties();
  }

  // Initialize the page
  initProperties();
});

// 4= Redefining Luxury Living 21 + 6+ 457

document.addEventListener('DOMContentLoaded', () => {
  const statItems = document.querySelectorAll('.stat-item');

  function animateNumber(el) {
    const isPercent = el.textContent.includes('%');
    const target = parseInt(el.textContent.replace(/\D/g, ''));
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      let value = Math.floor(eased * target);
      el.textContent = isPercent ? value + '%' : value + '+';

      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        const numberEl = entry.target.querySelector('.stat-number1');
        animateNumber(numberEl);
        obs.unobserve(entry.target); // animate once
      }
    });
  }, { threshold: 0.5 });

  statItems.forEach(item => observer.observe(item));
});

// Core Values That Define Us 
document.addEventListener('DOMContentLoaded', () => {
  const sectionTitle = document.querySelector('.section-Philosophy .section-title');
  const sectionSpan = document.querySelector('.section-Philosophy .section-title span');
  const sectionSubtitle = document.querySelector('.section-Philosophy .section-subtitle');
  const sectionLabel = document.querySelector('.section-Philosophy .section-label');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        sectionTitle.classList.add('animate-in');
        sectionSpan.classList.add('animate-in');
        sectionSubtitle.classList.add('animate-in');
        sectionLabel.classList.add('animate-in');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  });

  observer.observe(sectionTitle);
});


// 5 icons
document.addEventListener('DOMContentLoaded', () => {
  const valueIcons = document.querySelectorAll('.value-icon');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const delay = index * 0.1;
        setTimeout(() => {
          entry.target.classList.add('animate-in');
        }, delay * 1000);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  });

  valueIcons.forEach((icon) => {
    observer.observe(icon);
  });
});


// 3 edefining Luxury Living Through Innovative Design
document.addEventListener('DOMContentLoaded', () => {
  const aboutBadge = document.querySelector('.about-hero-content .hero-badge');
  const aboutTitle = document.querySelector('.about-hero-content .about-title');
  const aboutSpan = document.querySelector('.about-hero-content .about-title span');
  const aboutSubtitle = document.querySelector('.about-hero-content .about-subtitle');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        aboutBadge.classList.add('animate-in');
        aboutTitle.classList.add('animate-in');
        aboutSpan.classList.add('animate-in');
        aboutSubtitle.classList.add('animate-in');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  });

  observer.observe(aboutTitle);
});

// imp 6 CTA
const elements = document.querySelectorAll(
  '.reveal, .reveal-left, .reveal-right'
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  },
  {
    threshold: 0.2
  }
);

elements.forEach(el => observer.observe(el));

// Meet Our Experts
document.addEventListener('DOMContentLoaded', () => {
  const leadershipLabel = document.querySelector('.Leadership-label');
  const leadershipTitle = document.querySelector('.Leadership-title');
  const leadershipSpan = document.querySelector('.Leadership-title span');
  const leadershipSubtitle = document.querySelector('.Leadership-subtitle');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        leadershipLabel.classList.add('animate-in');
        leadershipTitle.classList.add('animate-in');
        leadershipSpan.classList.add('animate-in');
        leadershipSubtitle.classList.add('animate-in');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  });

  observer.observe(leadershipTitle);
});

// Let’s Talk
document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.animate');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, {
    threshold: 0.15
  });

  items.forEach(item => observer.observe(item));
});

// footer 
document.addEventListener('DOMContentLoaded', () => {
  const footerBrand = document.querySelector('.footer-brand');
  const footerLinks = document.querySelector('.footer-links');
  const footerNewsletter = document.querySelector('.footer-newsletter');
  const linkColumns = document.querySelectorAll('.link-column');
  const socialLinks = document.querySelectorAll('.social-link');
  const footerLinksList = document.querySelectorAll('.footer-link');
  const subscribeBtn = document.querySelector('.subscribe-btn');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        footerBrand.classList.add('animate-in');
        footerLinks.classList.add('animate-in');
        footerNewsletter.classList.add('animate-in');
        linkColumns.forEach((column) => {
          column.classList.add('animate-in');
        });
        socialLinks.forEach((link) => {
          link.classList.add('animate-in');
        });
        footerLinksList.forEach((link) => {
          link.classList.add('animate-in');
        });
        subscribeBtn.classList.add('animate-in');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  });

  observer.observe(footerBrand);
});
// BY  subhan
document.addEventListener('DOMContentLoaded', () => {
  const card = document.querySelector('.hero-stat-card');

  if (window.innerWidth <= 768) {
    // Mobile: show immediately
    card.classList.add('animate-in');
  } else {
    // Desktop: observer
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        card.classList.add('animate-in');
      }
    }, { threshold: 0.1 });

    observer.observe(card);
  }
});


// Project Slider with Text Change Effect Only
const projects = [
  {
    title: "Industrial Loft",
    year: "Completed 2022",
    location: "New York, USA",
    price: "$2.8M",
    theme: "Industrial",
    architect: "William Stone",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Modern Villa",
    year: "Completed 2023",
    location: "Los Angeles, USA",
    price: "$4.5M",
    theme: "Modern",
    architect: "Sarah Johnson",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Minimalist Penthouse",
    year: "Completed 2024",
    location: "Tokyo, Japan",
    price: "$3.8M",
    theme: "Minimalist",
    architect: "Kenji Tanaka",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Beach House",
    year: "Completed 2023",
    location: "Miami, USA",
    price: "$5.2M",
    theme: "Contemporary",
    architect: "Maria Rodriguez",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80"
  }
];

let currentIndex = 0;
let isAnimating = false;

// Initialize slider
function initSlider() {
  // Create first image (visible)
  const sliderContainer = document.querySelector('.slider-container');
  const firstSlide = document.createElement('div');
  firstSlide.className = 'slide active';
  firstSlide.style.backgroundImage = `url(${projects[0].image})`;
  sliderContainer.appendChild(firstSlide);

  // Create second image (hidden)
  const secondSlide = document.createElement('div');
  secondSlide.className = 'slide next';
  sliderContainer.appendChild(secondSlide);

  // Create indicators
  const indicatorsContainer = document.getElementById('slider-indicators');
  projects.forEach((_, i) => {
    const indicator = document.createElement("div");
    indicator.className = "slider-indicator";
    if (i === 0) indicator.classList.add("active");
    indicator.addEventListener("click", () => {
      if (!isAnimating && i !== currentIndex) {
        goToSlide(i);
      }
    });
    indicatorsContainer.appendChild(indicator);
  });

  // Navigation buttons
  document.getElementById("next-btn").onclick = nextSlide;
  document.getElementById("prev-btn").onclick = prevSlide;

  // Initial update
  updateSlideInfo();
}

// Next slide
function nextSlide() {
  if (isAnimating) return;

  const nextIndex = (currentIndex + 1) % projects.length;
  changeSlide(nextIndex);
}

// Previous slide
function prevSlide() {
  if (isAnimating) return;

  const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
  changeSlide(prevIndex);
}

// Go to specific slide
function goToSlide(slideIndex) {
  if (isAnimating || slideIndex === currentIndex) return;
  changeSlide(slideIndex);
}

// Change slide with animation
function changeSlide(newIndex) {
  isAnimating = true;
  const slides = document.querySelectorAll('.slide');
  const activeSlide = slides[0];
  const nextSlide = slides[1];

  // Set direction
  const direction = newIndex > currentIndex ? 'next' : 'prev';

  // Update next slide image
  nextSlide.style.backgroundImage = `url(${projects[newIndex].image})`;

  // Add animation classes
  activeSlide.classList.add('slide-out');
  nextSlide.classList.remove('next');
  nextSlide.classList.add('slide-in');

  // Update text with fade effect
  fadeOutText(() => {
    currentIndex = newIndex;
    updateSlideInfo();
    fadeInText();
  });

  // After animation completes
  setTimeout(() => {
    // Reset classes
    activeSlide.classList.remove('active', 'slide-out');
    activeSlide.classList.add('next');
    nextSlide.classList.remove('slide-in');
    nextSlide.classList.add('active');

    // Swap DOM order
    const container = document.querySelector('.slider-container');
    container.appendChild(activeSlide);

    // Update indicators
    updateIndicators();
    isAnimating = false;
  }, 300);
}

// Update indicators
function updateIndicators() {
  const indicators = document.querySelectorAll('.slider-indicator');
  indicators.forEach((indicator, i) => {
    if (i === currentIndex) {
      indicator.classList.add('active');
    } else {
      indicator.classList.remove('active');
    }
  });
}

// Text fade effects
function fadeOutText(callback) {
  const textElements = [
    document.getElementById('project-title'),
    document.getElementById('project-year'),
    document.getElementById('project-location'),
    document.getElementById('project-price'),
    document.getElementById('project-theme'),
    document.getElementById('project-architect')
  ];

  textElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(10px)';
  });

  setTimeout(callback, 150);
}

function fadeInText() {
  const textElements = [
    document.getElementById('project-title'),
    document.getElementById('project-year'),
    document.getElementById('project-location'),
    document.getElementById('project-price'),
    document.getElementById('project-theme'),
    document.getElementById('project-architect')
  ];

  setTimeout(() => {
    textElements.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }, 50);
}

// Update slide information
function updateSlideInfo() {
  const project = projects[currentIndex];

  document.getElementById("project-title").innerText = project.title;
  document.getElementById("project-year").innerText = project.year;
  document.getElementById("project-location").innerText = project.location;
  document.getElementById("project-price").innerText = project.price;
  document.getElementById("project-theme").innerText = project.theme;
  document.getElementById("project-architect").innerText = project.architect;

  // Update indicators
  updateIndicators();
}

// Auto-slide
let autoSlideInterval;
function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 4000);
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

// ===== Mouse Drag Support =====
let isDragging = false;
let startX = 0;
let endX = 0;

const slider = document.querySelector('.slider-container');

// Mouse down
slider.addEventListener('mousedown', (e) => {
  isDragging = true;
  startX = e.clientX;
  stopAutoSlide();
});

// Mouse move
slider.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  endX = e.clientX;
});
// Mouse up
slider.addEventListener('mouseup', () => {
  if (!isDragging) return;
  handleDrag();
});

// Mouse leave (safety)
slider.addEventListener('mouseleave', () => {
  if (!isDragging) return;
  handleDrag();
});

// Drag decision
function handleDrag() {
  isDragging = false;
  const diff = startX - endX;

  if (Math.abs(diff) > 50) { // minimum drag
    if (diff > 0) {
      nextSlide();   // drag left
    } else {
      prevSlide();   // drag right
    }
  }

  startAutoSlide();
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  startAutoSlide();

  // Pause on hover
  const sliderContainer = document.querySelector('.slider-container');
  const infoBox = document.querySelector('.project-info-box');

  sliderContainer.addEventListener('mouseenter', stopAutoSlide);
  sliderContainer.addEventListener('mouseleave', startAutoSlide);
  infoBox.addEventListener('mouseenter', stopAutoSlide);
  infoBox.addEventListener('mouseleave', startAutoSlide);
});