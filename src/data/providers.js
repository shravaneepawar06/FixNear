const providers = [
    // Electrician 
    { id: 1, name: "Rahul Sharma", service: "electrician", experience: 9, rating: 4.8, reviewCount: 214, startingPrice: 299, location: "Andheri", pincode: "400053", available: true, verified: true, completedJobs: 640, punctuality: 96, photo: "https://i.pravatar.cc/300?img=12" },
    { id: 9, name: "Sanjay Gupta", service: "electrician", experience: 6, rating: 4.5, reviewCount: 132, startingPrice: 349, location: "Borivali", pincode: "400066", available: true, verified: true, completedJobs: 410, punctuality: 91, photo: "https://i.pravatar.cc/300?img=14" },
    { id: 10, name: "Mohan Yadav", service: "electrician", experience: 12, rating: 4.3, reviewCount: 88, startingPrice: 399, location: "Thane", pincode: "400603", available: false, verified: false, completedJobs: 350, punctuality: 84, photo: "https://i.pravatar.cc/300?img=11" },

    // Plumbing
    { id: 2, name: "Amit Patil", service: "plumbing", experience: 7, rating: 4.6, reviewCount: 158, startingPrice: 349, location: "Borivali", pincode: "400066", available: true, verified: true, completedJobs: 480, punctuality: 92, photo: "https://i.pravatar.cc/300?img=15" },
    { id: 11, name: "Ganesh More", service: "plumbing", experience: 10, rating: 4.7, reviewCount: 201, startingPrice: 329, location: "Andheri", pincode: "400058", available: true, verified: true, completedJobs: 590, punctuality: 95, photo: "https://i.pravatar.cc/300?img=8" },
    { id: 12, name: "Salman Ansari", service: "plumbing", experience: 5, rating: 4.3, reviewCount: 64, startingPrice: 399, location: "Vasai", pincode: "401201", available: true, verified: false, completedJobs: 190, punctuality: 86, photo: "https://i.pravatar.cc/300?img=13" },

    // AC Repair 
    { id: 3, name: "Imran Shaikh", service: "ac-repair", experience: 11, rating: 4.9, reviewCount: 302, startingPrice: 499, location: "Thane", pincode: "400601", available: true, verified: true, completedJobs: 910, punctuality: 97, photo: "https://i.pravatar.cc/300?img=33" },
    { id: 13, name: "Rakesh Menon", service: "ac-repair", experience: 8, rating: 4.6, reviewCount: 175, startingPrice: 549, location: "Andheri", pincode: "400069", available: true, verified: true, completedJobs: 520, punctuality: 93, photo: "https://i.pravatar.cc/300?img=17" },
    { id: 14, name: "Tarun Bhatia", service: "ac-repair", experience: 4, rating: 4.4, reviewCount: 71, startingPrice: 449, location: "Borivali", pincode: "400092", available: false, verified: true, completedJobs: 210, punctuality: 88, photo: "https://i.pravatar.cc/300?img=18" },

    // Home Cleaning
    { id: 4, name: "Sunita Verma", service: "home-cleaning", experience: 6, rating: 4.7, reviewCount: 189, startingPrice: 799, location: "Mumbai", pincode: "400001", available: false, verified: true, completedJobs: 520, punctuality: 94, photo: "https://i.pravatar.cc/300?img=47" },
    { id: 15, name: "Pooja Salvi", service: "home-cleaning", experience: 7, rating: 4.8, reviewCount: 226, startingPrice: 749, location: "Thane", pincode: "400602", available: true, verified: true, completedJobs: 610, punctuality: 96, photo: "https://i.pravatar.cc/300?img=5" },
    { id: 16, name: "Kavita Rane", service: "home-cleaning", experience: 3, rating: 4.5, reviewCount: 83, startingPrice: 899, location: "Borivali", pincode: "400092", available: true, verified: false, completedJobs: 240, punctuality: 87, photo: "https://i.pravatar.cc/300?img=1" },

    // Painting
    { id: 5, name: "Deepak Joshi", service: "painting", experience: 12, rating: 4.5, reviewCount: 97, startingPrice: 1499, location: "Vasai", pincode: "401201", available: true, verified: false, completedJobs: 260, punctuality: 85, photo: "https://i.pravatar.cc/300?img=52" },
    { id: 17, name: "Suresh Pawar", service: "painting", experience: 14, rating: 4.7, reviewCount: 143, startingPrice: 1399, location: "Andheri", pincode: "400053", available: true, verified: true, completedJobs: 380, punctuality: 93, photo: "https://i.pravatar.cc/300?img=51" },
    { id: 18, name: "Nilesh Gawde", service: "painting", experience: 6, rating: 4.3, reviewCount: 52, startingPrice: 1299, location: "Thane", pincode: "400601", available: false, verified: true, completedJobs: 150, punctuality: 89, photo: "https://i.pravatar.cc/300?img=53" },

    // Carpentry 
    { id: 6, name: "Vikram Nair", service: "carpentry", experience: 8, rating: 4.4, reviewCount: 76, startingPrice: 399, location: "Andheri", pincode: "400058", available: true, verified: true, completedJobs: 310, punctuality: 90, photo: "https://i.pravatar.cc/300?img=60" },
    { id: 19, name: "Ramesh Chavan", service: "carpentry", experience: 15, rating: 4.6, reviewCount: 119, startingPrice: 449, location: "Borivali", pincode: "400066", available: true, verified: true, completedJobs: 470, punctuality: 94, photo: "https://i.pravatar.cc/300?img=59" },
    { id: 20, name: "Joseph D'Souza", service: "carpentry", experience: 9, rating: 4.5, reviewCount: 90, startingPrice: 379, location: "Vasai", pincode: "401202", available: true, verified: false, completedJobs: 280, punctuality: 88, photo: "https://i.pravatar.cc/300?img=57" },

    // Appliance Repair 
    { id: 7, name: "Faisal Khan", service: "appliance-repair", experience: 10, rating: 4.7, reviewCount: 241, startingPrice: 449, location: "Borivali", pincode: "400092", available: true, verified: true, completedJobs: 730, punctuality: 95, photo: "https://i.pravatar.cc/300?img=68" },
    { id: 21, name: "Prakash Iyer", service: "appliance-repair", experience: 7, rating: 4.5, reviewCount: 138, startingPrice: 499, location: "Thane", pincode: "400601", available: true, verified: true, completedJobs: 400, punctuality: 92, photo: "https://i.pravatar.cc/300?img=65" },
    { id: 22, name: "Zubair Qureshi", service: "appliance-repair", experience: 4, rating: 4.2, reviewCount: 55, startingPrice: 399, location: "Mumbai", pincode: "400008", available: false, verified: false, completedJobs: 170, punctuality: 83, photo: "https://i.pravatar.cc/300?img=64" },

    // Pest Control 
    { id: 8, name: "Meera Kulkarni", service: "pest-control", experience: 5, rating: 4.6, reviewCount: 120, startingPrice: 899, location: "Thane", pincode: "400602", available: false, verified: true, completedJobs: 350, punctuality: 91, photo: "https://i.pravatar.cc/300?img=44" },
    { id: 23, name: "Arjun Wagh", service: "pest-control", experience: 9, rating: 4.7, reviewCount: 167, startingPrice: 849, location: "Andheri", pincode: "400053", available: true, verified: true, completedJobs: 480, punctuality: 94, photo: "https://i.pravatar.cc/300?img=61" },
    { id: 24, name: "Rohan Dalvi", service: "pest-control", experience: 3, rating: 4.4, reviewCount: 61, startingPrice: 999, location: "Vasai", pincode: "401201", available: true, verified: false, completedJobs: 190, punctuality: 86, photo: "https://i.pravatar.cc/300?img=56" },
];

export default providers;