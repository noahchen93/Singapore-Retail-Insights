document.addEventListener('DOMContentLoaded', function() {
    // Market Trends Data
    const marketTrends = [
        {
            id: 'technology',
            name: 'Technology Adoption',
            icon: 'smartphone',
            description: 'High penetration of e-commerce, mobile payments, and digital technologies transforming retail experiences.',
            impact: 85,
            color: 'blue',
            examples: [
                'E-commerce platforms',
                'Contactless payments',
                'Online-to-offline integration',
                'Data-driven personalization'
            ],
            image: 'https://substackcdn.com/image/fetch/f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fbucketeer-e05bbc84-baa3-437e-9518-adb32be77984.s3.amazonaws.com%2Fpublic%2Fimages%2Fb6a0675f-0e4c-4636-a058-5e3dddca22c5_900x600.png'
        },
        {
            id: 'sustainability',
            name: 'Sustainability',
            icon: 'leaf',
            description: 'Growing consumer awareness and preference for environmentally sustainable products and ethical practices.',
            impact: 65,
            color: 'green',
            examples: [
                'Eco-friendly products',
                'Reduced packaging',
                'Ethical sourcing',
                'Second-hand markets'
            ],
            image: 'https://www.tiktok.com/api/img/?itemId=7472307325458484488&location=0&aid=1988'
        },
        {
            id: 'health',
            name: 'Health & Wellness',
            icon: 'heart-pulse',
            description: 'Increased focus on health, nutrition, fitness, and overall wellbeing affecting consumer choices.',
            impact: 75,
            color: 'orange',
            examples: [
                'Organic and health foods',
                'Fitness equipment and services',
                'Mental health solutions',
                'Preventive healthcare'
            ],
            image: 'https://www.lifestreamgroup.com/image/catalog/images/about_labo/afc-labo-product-range-2023.jpg'
        }
    ];

    // Render Market Trend Cards
    const marketTrendsContainer = document.querySelector('#market-trends .grid');
    
    marketTrends.forEach(trend => {
        // Determine color classes based on trend color
        let colorClasses = {
            blue: {
                bg: 'bg-blue-500',
                light: 'bg-blue-100',
                text: 'text-blue-800'
            },
            green: {
                bg: 'bg-green-500',
                light: 'bg-green-100',
                text: 'text-green-800'
            },
            orange: {
                bg: 'bg-orange-500',
                light: 'bg-orange-100',
                text: 'text-orange-800'
            }
        }[trend.color];
        
        const card = document.createElement('div');
        card.className = 'trend-card bg-white rounded-xl shadow-sm overflow-hidden';
        card.innerHTML = `
            <div class="h-48 overflow-hidden">
                <img src="${trend.image}" alt="${trend.name}" class="w-full h-full object-cover">
            </div>
            <div class="p-6">
                <div class="flex items-center mb-4">
                    <div class="w-10 h-10 rounded-full ${colorClasses.light} flex items-center justify-center mr-3">
                        <i data-lucide="${trend.icon}" class="w-5 h-5 ${colorClasses.text}"></i>
                    </div>
                    <h3 class="text-lg font-semibold">${trend.name}</h3>
                </div>
                <p class="text-gray-600 text-sm mb-4">${trend.description}</p>
                
                <div class="mb-4">
                    <div class="flex justify-between items-center mb-1">
                        <span class="text-xs font-medium text-gray-500">Impact Level</span>
                        <span class="text-xs font-medium ${colorClasses.text}">${trend.impact}%</span>
                    </div>
                    <div class="progress-bar bg-gray-200">
                        <div class="${colorClasses.bg}" style="width: ${trend.impact}%"></div>
                    </div>
                </div>
                
                <div>
                    <h4 class="text-xs font-medium text-gray-500 uppercase mb-2">Key Examples</h4>
                    <ul class="text-sm space-y-1">
                        ${trend.examples.map(example => `<li class="flex items-start">
                            <span class="${colorClasses.text} mr-2">•</span>
                            <span>${example}</span>
                        </li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        
        marketTrendsContainer.appendChild(card);
    });
    
    // Initialize Lucide icons after dynamically adding content
    lucide.createIcons();
});
