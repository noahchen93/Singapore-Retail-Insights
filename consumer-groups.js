document.addEventListener('DOMContentLoaded', function() {
    // Consumer Groups Data
    const consumerGroups = [
        {
            id: 'young-professionals',
            name: 'Young Professionals',
            icon: 'briefcase',
            description: 'Ages 20-35, tech-savvy, value experiences over possessions, and prioritize convenience in their shopping.',
            characteristics: [
                'Experience-oriented shopping',
                'Brand conscious and trend followers',
                'Digital wallet and mobile payment users',
                'Online shopping advocates'
            ],
            image: 'https://images.unsplash.com/photo-1516422641841-cd9803ab02c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzOTIwMjF8MHwxfHNlYXJjaHwyMHx8c2luZ2Fwb3JlfGVufDB8fHx8MTczMDM3ODA0M3ww&ixlib=rb-4.0.3&q=80&w=1080'
        },
        {
            id: 'established-families',
            name: 'Established Families',
            icon: 'home',
            description: 'Ages 35-55 with children, focused on family needs, value-conscious, and make planned purchases.',
            characteristics: [
                'Value and quality-oriented',
                'Plan purchases carefully',
                'Mix of online and physical shopping',
                'Influenced by product reviews'
            ],
            image: 'https://storage.googleapis.com/opinion-cms-cwg-tw/article/202203/article-623c3d6b0c55d.jpg'
        },
        {
            id: 'elderly',
            name: 'Elderly / Empty Nesters',
            icon: 'heart',
            description: 'Ages 55+, traditional shoppers, brand loyal, and increasingly adopting digital channels with assistance.',
            characteristics: [
                'Health and comfort prioritization',
                'Prefer physical store experiences',
                'High brand loyalty',
                'Traditional payment methods'
            ],
            image: 'https://static.redants.sg/s3fs-public/inline_images/20211012/20211012%20table.jpg?w=400&dpr=2.6'
        },
        {
            id: 'expatriates',
            name: 'Affluent Expatriates',
            icon: 'globe',
            description: 'International residents with high disposable income, seeking quality products and premium experiences.',
            characteristics: [
                'Luxury and premium focused',
                'International brand preference',
                'Convenience and service quality',
                'International payment methods'
            ],
            image: 'https://lh7-us.googleusercontent.com/docsz/AD_4nXc7Amh2fSE1YgEkwC4pPWJbvVlXSuKomDdGo5yzLzMSB_74zi3PP-1fTQT_gw7HLvoQkcf88pHKMqYZKm5wEDlVt3WJtN7BaZuSHHT221PCxOkSdcjDZYISF6J8zacVZI5EMge1fdUXUICG6wr8CrOpn0VHKaczkbiBrBPCdA?key=IDP5rMxnv-2BsMvFGpqB7g'
        }
    ];

    // Render Consumer Group Cards
    const consumerGroupsContainer = document.querySelector('#consumer-groups .grid');
    
    consumerGroups.forEach(group => {
        const card = document.createElement('div');
        card.className = 'consumer-group-card bg-white';
        card.innerHTML = `
            <div class="h-48 overflow-hidden">
                <img src="${group.image}" alt="${group.name}" class="w-full h-full object-cover">
            </div>
            <div class="p-6">
                <div class="flex items-center mb-4">
                    <div class="consumer-group-icon mr-3">
                        <i data-lucide="${group.icon}" class="w-5 h-5"></i>
                    </div>
                    <h3 class="text-lg font-semibold">${group.name}</h3>
                </div>
                <p class="text-gray-600 text-sm mb-4">${group.description}</p>
                <div>
                    <h4 class="text-xs font-medium text-gray-500 uppercase mb-2">Key Characteristics</h4>
                    <ul class="text-sm space-y-1">
                        ${group.characteristics.map(char => `<li class="flex items-start">
                            <span class="text-red-500 mr-2">•</span>
                            <span>${char}</span>
                        </li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        
        consumerGroupsContainer.appendChild(card);
    });
    
    // Initialize Lucide icons after dynamically adding content
    lucide.createIcons();
});
