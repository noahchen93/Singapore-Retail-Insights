document.addEventListener('DOMContentLoaded', function() {
    // Map Areas Data
    const mapAreas = [
        {
            id: 'orchard',
            name: 'Orchard Road',
            description: 'Singapore\'s premier shopping belt featuring luxury brands, department stores, and lifestyle malls.',
            coordinates: [180, 150, 60, 40],
            type: 'rect',
            interests: ['luxury', 'tech', 'health'],
            recommendations: [
                'ION Orchard - Luxury flagship stores',
                'Takashimaya - Japanese department store',
                'Apple Store - Tech flagship',
                'Design Orchard - Local designer showcase'
            ],
            image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/a1/69/4c/ion-orchard-during-the.jpg?w=500&h=500&s=1'
        },
        {
            id: 'marina',
            name: 'Marina Bay',
            description: 'Upscale shopping district with luxury brands, international retailers, and unique architecture.',
            coordinates: [280, 260, 40],
            type: 'circle',
            interests: ['luxury', 'tech'],
            recommendations: [
                'The Shoppes at Marina Bay Sands',
                'Louis Vuitton Island Maison',
                'Apple Marina Bay Sands',
                'Helix Bridge Shops'
            ],
            image: 'https://zh.marinabaysands.com/content/dam/marinabaysands/brand-refresh/shopee/masthead/shoppes-landing-masthead-mobile-1080x1440.jpg'
        },
        {
            id: 'bugis',
            name: 'Bugis & Kampong Glam',
            description: 'Vibrant district blending modern malls with traditional shops and cultural attractions.',
            coordinates: [320, 190, 50, 60],
            type: 'rect',
            interests: ['local', 'family'],
            recommendations: [
                'Bugis Junction - Modern mall',
                'Bugis Street - Affordable fashion',
                'Haji Lane - Indie boutiques',
                'Arab Street - Traditional textiles'
            ],
            image: 'https://chinatown.sg/wp-content/uploads/2024/05/MJ-Inside_Bugis_Mall.jpg'
        },
        {
            id: 'chinatown',
            name: 'Chinatown',
            description: 'Historic district offering traditional goods, cultural products, and authentic local experiences.',
            coordinates: [200, 240, 40],
            type: 'circle',
            interests: ['local', 'health'],
            recommendations: [
                'Chinatown Complex - Local market',
                'People\'s Park Complex - Chinese products',
                'Yue Hwa - Traditional Chinese goods',
                'Traditional Medicine Halls'
            ],
            image: 'https://himg2.huanqiucdn.cn/attachment2010/2016/1213/20161213115605655.jpg?imageView2/2/w/750'
        },
        {
            id: 'jurong',
            name: 'Jurong East',
            description: 'Suburban retail hub with family-friendly malls, diverse dining options, and entertainment.',
            coordinates: [80, 280, 60, 40],
            type: 'rect',
            interests: ['family', 'tech'],
            recommendations: [
                'JEM - Integrated mall',
                'Westgate - Family lifestyle',
                'IMM Outlet Mall - Discount shopping',
                'Courts Megastore - Electronics'
            ],
            image: 'https://www.edb.gov.sg/content/dam/edb-zh/our-industries/electronics/in-focus/new-555x439-a-smart-future.jpg'
        }
    ];

    // Create SVG Map
    const mapContainer = document.getElementById('sg-map');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.setAttribute('viewBox', '0 0 400 400');
    
    // Add map base
    const mapBase = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    mapBase.setAttribute('d', 'M50,70 Q80,50,150,60 T250,70 Q300,80,320,150 T300,250 Q280,300,200,280 T100,270 Q50,250,40,200 T50,70 Z');
    mapBase.setAttribute('fill', '#f3f4f6');
    mapBase.setAttribute('stroke', '#d1d5db');
    mapBase.setAttribute('stroke-width', '2');
    svg.appendChild(mapBase);
    
    // Add water around the island
    const water = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    water.setAttribute('x', '0');
    water.setAttribute('y', '0');
    water.setAttribute('width', '400');
    water.setAttribute('height', '400');
    water.setAttribute('fill', '#dbeafe');
    water.setAttribute('z-index', '-1');
    svg.insertBefore(water, mapBase);
    
    // Add areas
    mapAreas.forEach(area => {
        let shape;
        if (area.type === 'rect') {
            shape = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            shape.setAttribute('x', area.coordinates[0]);
            shape.setAttribute('y', area.coordinates[1]);
            shape.setAttribute('width', area.coordinates[2]);
            shape.setAttribute('height', area.coordinates[3]);
            shape.setAttribute('rx', '5');
        } else if (area.type === 'circle') {
            shape = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            shape.setAttribute('cx', area.coordinates[0]);
            shape.setAttribute('cy', area.coordinates[1]);
            shape.setAttribute('r', area.coordinates[2]);
        }
        
        shape.setAttribute('fill', '#ffffff');
        shape.setAttribute('stroke', '#9ca3af');
        shape.setAttribute('stroke-width', '1');
        shape.setAttribute('class', 'map-area');
        shape.setAttribute('data-id', area.id);
        shape.setAttribute('data-interests', area.interests.join(','));
        
        // Add hover title
        const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
        title.textContent = area.name;
        shape.appendChild(title);
        
        svg.appendChild(shape);
        
        // Add text label
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', area.type === 'rect' ? area.coordinates[0] + area.coordinates[2]/2 : area.coordinates[0]);
        text.setAttribute('y', area.type === 'rect' ? area.coordinates[1] + area.coordinates[3]/2 : area.coordinates[1]);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'middle');
        text.setAttribute('font-size', '10');
        text.setAttribute('font-weight', 'bold');
        text.setAttribute('pointer-events', 'none');
        text.textContent = area.name;
        svg.appendChild(text);
    });
    
    mapContainer.appendChild(svg);
    
    // Handle map interactions
    const mapAreas2 = document.querySelectorAll('.map-area');
    const districtInfo = document.getElementById('district-info');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Set up click handlers for map areas
    mapAreas2.forEach(area => {
        area.addEventListener('click', function() {
            // Remove active class from all areas
            mapAreas2.forEach(a => a.classList.remove('active'));
            
            // Add active class to clicked area
            this.classList.add('active');
            
            // Find the corresponding area data
            const areaId = this.getAttribute('data-id');
            const areaData = mapAreas.find(a => a.id === areaId);
            
            // Update district info
            districtInfo.innerHTML = `
                <div class="mb-4">
                    <img src="${areaData.image}" alt="${areaData.name}" class="w-full h-32 object-cover rounded-lg mb-3">
                    <h3 class="text-lg font-semibold mb-2">${areaData.name}</h3>
                    <p class="text-gray-600 text-sm">${areaData.description}</p>
                </div>
                <div>
                    <h4 class="text-sm font-medium text-gray-500 mb-2">Popular Destinations</h4>
                    <ul class="text-sm space-y-1">
                        ${areaData.recommendations.map(rec => `<li class="flex items-start">
                            <span class="text-red-500 mr-2">•</span>
                            <span>${rec}</span>
                        </li>`).join('')}
                    </ul>
                </div>
            `;
        });
    });
    
    // Set up filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Toggle active class on this button
            this.classList.toggle('active');
            
            // Check which filters are active
            const activeFilters = Array.from(document.querySelectorAll('.filter-btn.active'))
                .map(btn => btn.getAttribute('data-filter'));
            
            // Show/hide map areas based on filters
            mapAreas2.forEach(area => {
                const areaInterests = area.getAttribute('data-interests').split(',');
                
                if (activeFilters.length === 0 || activeFilters.some(f => areaInterests.includes(f))) {
                    area.style.opacity = '1';
                    area.style.pointerEvents = 'auto';
                } else {
                    area.style.opacity = '0.3';
                    area.style.pointerEvents = 'none';
                }
            });
        });
    });
});
