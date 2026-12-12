

const businesses = [

    {
        id: 1,
        name: "Mitho Momo Ghar",
        category: "Restaurants",
        suburb: "Thamel",
        rating: 4.8,
        description: "Traditional Nepali momo, chowmein and delicious local dishes.",
        image: "images/restaurant-1.jpg",
        hours: "10:00 AM - 9:00 PM",
        email: "mithomomo@example.com",
        featured: true
    },
    {
        id: 2,
        name: "Aama Ko Bhanchha",
        category: "Restaurants",
        suburb: "Lazimpat",
        rating: 4.9,
        description: "Homemade Nepali dal bhat, tarkari and traditional Thakali meals.",
        image: "images/restaurant-2.jpg",
        hours: "10:00 AM - 9:00 PM",
        email: "aamabhanchha@example.com",
        featured: true
    },
    {
        id: 3,
        name: "Newa Khaja Ghar",
        category: "Restaurants",
        suburb: "Basantapur",
        rating: 4.7,
        description: "Traditional Newari food including choila, bara and yomari.",
        image: "images/restaurant-3.jpg",
        hours: "11:00 AM - 8:00 PM",
        email: "newakhaja@example.com",
        featured: true
    },

    {
        id: 4,
        name: "Chiya Chautari",
        category: "Cafes",
        suburb: "Thamel",
        rating: 4.8,
        description: "Traditional Nepali milk tea, coffee and freshly prepared snacks.",
        image: "images/cafe-1.jpg",
        hours: "7:00 AM - 8:00 PM",
        email: "chiyachautari@example.com",
        featured: true
    },
    {
        id: 5,
        name: "Bihani Coffee Ghar",
        category: "Cafes",
        suburb: "New Baneshwor",
        rating: 4.6,
        description: "Locally grown Nepali coffee, breakfast and fresh pastries.",
        image: "images/cafe-2.jpg",
        hours: "7:00 AM - 7:00 PM",
        email: "bihani@example.com",
        featured: true
    },
    {
        id: 6,
        name: "Mitho Chiya Pasal",
        category: "Cafes",
        suburb: "Boudha",
        rating: 4.7,
        description: "A peaceful place to enjoy Nepali tea and light meals.",
        image: "images/mithochiya.jpg",
        hours: "6:30 AM - 8:00 PM",
        email: "mithochiya@example.com",
        featured: false
    },

    {
        id: 7,
        name: "Hamro Taja Bazaar",
        category: "Shopping",
        suburb: "Kalimati",
        rating: 4.7,
        description: "Fresh vegetables, fruits and locally produced groceries.",
        image: "images/shopping-1.jpg",
        hours: "6:00 AM - 8:00 PM",
        email: "hamrobazaar@example.com",
        featured: true
    },
    {
        id: 8,
        name: "Sundar Poshak",
        category: "Shopping",
        suburb: "New Road",
        rating: 4.5,
        description: "Traditional Nepali clothing, modern fashion and accessories.",
        image: "images/shopping-2.jpg",
        hours: "10:00 AM - 8:00 PM",
        email: "sundarposhak@example.com",
        featured: true
    },
    {
        id: 9,
        name: "Nepali Kala Ghar",
        category: "Shopping",
        suburb: "Asan",
        rating: 4.8,
        description: "Handmade Nepali crafts, traditional artwork and souvenirs.",
        image: "images/kalaghar.jpg",
        hours: "9:00 AM - 7:00 PM",
        email: "kalaghar@example.com",
        featured: false
    },

    {
        id: 10,
        name: "Swastha Jeevan Kendra",
        category: "Health",
        suburb: "Maharajgunj",
        rating: 4.8,
        description: "Community health and general wellbeing services.",
        image: "images/health-1.jpg",
        hours: "8:00 AM - 6:00 PM",
        email: "swasthajeevan@example.com",
        featured: true
    },
    {
        id: 11,
        name: "Aarogya Sewa Kendra",
        category: "Health",
        suburb: "Chabahil",
        rating: 4.6,
        description: "General health consultations and wellness services.",
        image: "images/health-2.jpg",
        hours: "9:00 AM - 6:00 PM",
        email: "aarogya@example.com",
        featured: true
    },
    {
        id: 12,
        name: "Muskan Danta Sewa",
        category: "Health",
        suburb: "New Baneshwor",
        rating: 4.9,
        description: "Dental care services for individuals and families.",
        image: "images/Muskan.jpg",
        hours: "9:00 AM - 5:00 PM",
        email: "muskan@example.com",
        featured: false
    },

    {
        id: 13,
        name: "Hamro Marmat Sewa",
        category: "Services",
        suburb: "Koteshwor",
        rating: 4.7,
        description: "Household repairs, electrical maintenance and general services.",
        image: "images/mantra.jpg",
        hours: "8:00 AM - 6:00 PM",
        email: "hamromarmat@example.com",
        featured: false
    },
    {
        id: 14,
        name: "Safaa Ghar Sewa",
        category: "Services",
        suburb: "Balaju",
        rating: 4.8,
        description: "Residential and commercial cleaning services.",
        image: "images/safa.jpg",
        hours: "7:00 AM - 6:00 PM",
        email: "safaaghar@example.com",
        featured: false
    },
    {
        id: 15,
        name: "Bharpardo Dhara Sewa",
        category: "Services",
        suburb: "Kalanki",
        rating: 4.6,
        description: "Plumbing, water pipe repairs and household maintenance.",
        image: "images/bhar.jpg",
        hours: "7:00 AM - 7:00 PM",
        email: "dharasewa@example.com",
        featured: false
    },

    {
        id: 16,
        name: "Shakti Fitness Kendra",
        category: "Fitness",
        suburb: "Thamel",
        rating: 4.9,
        description: "Modern gym equipment and personal fitness training.",
        image: "images/shakti.jpg",
        hours: "5:00 AM - 9:00 PM",
        email: "shaktifitness@example.com",
        featured: false
    },
    {
        id: 17,
        name: "Balio Nepal Gym",
        category: "Fitness",
        suburb: "Gongabu",
        rating: 4.7,
        description: "Strength training, bodybuilding and cardio facilities.",
        image: "images/balio.jpg",
        hours: "5:00 AM - 9:00 PM",
        email: "balionepal@example.com",
        featured: false
    },
    {
        id: 18,
        name: "Shanti Yoga Kendra",
        category: "Fitness",
        suburb: "Boudha",
        rating: 4.8,
        description: "Yoga, meditation and relaxation classes for all levels.",
        image: "images/shanti.jpg",
        hours: "6:00 AM - 7:00 PM",
        email: "shantiyoga@example.com",
        featured: false
    }
];
