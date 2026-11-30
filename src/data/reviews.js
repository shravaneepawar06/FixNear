const reviews = [
    { id: "r1", providerId: 1, name: "Priya Mehta", rating: 5, comment: "Fixed my switchboard in under an hour. Very professional and tidy.", date: "2026-09-14" },
    { id: "r2", providerId: 2, name: "Karan Desai", rating: 5, comment: "Found and fixed a hidden leak that two other plumbers missed.", date: "2026-09-28" },
    { id: "r3", providerId: 3, name: "Neha Kapoor", rating: 5, comment: "AC was cooling like new again. Arrived exactly on time.", date: "2026-10-03" },
    { id: "r4", providerId: 4, name: "Rohit Jadhav", rating: 4, comment: "Deep cleaning was thorough. Kitchen looks brand new.", date: "2026-10-11" },
    { id: "r5", providerId: 7, name: "Anita Rao", rating: 5, comment: "Washing machine repaired same day at a fair price.", date: "2026-10-19" },
    { id: "r6", providerId: 5, name: "Manoj Kale", rating: 4, comment: "Good finish on the walls. Took one day longer than promised.", date: "2026-10-05" },
    { id: "r7", providerId: 6, name: "Shweta Naik", rating: 4, comment: "Repaired my wardrobe door neatly. Fair price.", date: "2026-10-08" },
    { id: "r8", providerId: 8, name: "Dinesh Patel", rating: 5, comment: "Cockroach problem gone after one visit. Polite and careful.", date: "2026-10-12" },

    { id: "r9", providerId: 9, name: "Pallavi Shah", rating: 5, comment: "Installed three ceiling fans quickly and cleaned up after.", date: "2026-10-15" },
    { id: "r10", providerId: 9, name: "Nitin Rao", rating: 4, comment: "Good work on the socket repair. Reached a little late.", date: "2026-09-30" },
    { id: "r11", providerId: 10, name: "Ajay Thakur", rating: 4, comment: "Experienced and fixed the tripping issue. Pricey but solid.", date: "2026-09-21" },

    { id: "r12", providerId: 11, name: "Sneha Pillai", rating: 5, comment: "Replaced our bathroom pipes neatly with no mess.", date: "2026-10-17" },
    { id: "r13", providerId: 11, name: "Harsh Vora", rating: 5, comment: "Quick, honest and fairly priced. Will call again.", date: "2026-10-02" },
    { id: "r14", providerId: 12, name: "Leena Fernandes", rating: 4, comment: "Fixed the kitchen tap and a small leak. Good value.", date: "2026-09-25" },

    { id: "r15", providerId: 13, name: "Vivek Sethi", rating: 5, comment: "Gas refill done properly and the AC cools much better now.", date: "2026-10-20" },
    { id: "r16", providerId: 13, name: "Tanvi Joshi", rating: 4, comment: "Thorough service. Explained everything clearly.", date: "2026-10-09" },
    { id: "r17", providerId: 14, name: "Mahesh Iyer", rating: 4, comment: "Solved the water leakage from the indoor unit.", date: "2026-09-18" },

    { id: "r18", providerId: 15, name: "Rutuja Kamat", rating: 5, comment: "Our 2 BHK looked spotless. Team was on time and polite.", date: "2026-10-21" },
    { id: "r19", providerId: 15, name: "Aditya Menon", rating: 5, comment: "Sofa cleaning removed stains I thought were permanent.", date: "2026-10-06" },
    { id: "r20", providerId: 16, name: "Farida Sheikh", rating: 4, comment: "Bathroom deep clean was great. Slightly rushed on the kitchen.", date: "2026-09-27" },

    { id: "r21", providerId: 17, name: "Gaurav Dixit", rating: 5, comment: "Bedroom repaint is flawless. Covered all the furniture well.", date: "2026-10-14" },
    { id: "r22", providerId: 17, name: "Ritu Bansal", rating: 4, comment: "Great texture finish. Slightly above my budget.", date: "2026-09-29" },
    { id: "r23", providerId: 18, name: "Omkar Shinde", rating: 4, comment: "Waterproofing done well. Communication could be better.", date: "2026-09-19" },

    { id: "r24", providerId: 19, name: "Swati Hegde", rating: 5, comment: "Built a custom shelf exactly as I imagined it.", date: "2026-10-18" },
    { id: "r25", providerId: 19, name: "Jatin Doshi", rating: 4, comment: "Neat work on the window frames. Good finish.", date: "2026-10-01" },
    { id: "r26", providerId: 20, name: "Clara Pinto", rating: 5, comment: "Assembled our whole bedroom set in a couple of hours.", date: "2026-10-10" },

    { id: "r27", providerId: 21, name: "Lakshmi Nair", rating: 5, comment: "Fixed the refrigerator cooling issue on the same day.", date: "2026-10-16" },
    { id: "r28", providerId: 21, name: "Sameer Kulkarni", rating: 4, comment: "Geyser repaired quickly and the price was fair.", date: "2026-10-04" },
    { id: "r29", providerId: 22, name: "Bilal Khan", rating: 4, comment: "Washing machine works again. Affordable.", date: "2026-09-22" },

    { id: "r30", providerId: 23, name: "Devika Rao", rating: 5, comment: "Termite treatment was thorough, with clear aftercare tips.", date: "2026-10-13" },
    { id: "r31", providerId: 23, name: "Yash Malhotra", rating: 5, comment: "No more mosquitoes in the balcony. Safe products used.", date: "2026-10-07" },
    { id: "r32", providerId: 24, name: "Anjali Gokhale", rating: 4, comment: "Bed bug treatment worked. Needed a follow-up visit.", date: "2026-09-26" },
];

// Short quotes shown on the home page
export const testimonials = [
    { id: "t1", name: "Priya Mehta", area: "Andheri", rating: 5, text: "I booked an electrician at 9 PM and he reached within 40 minutes. FixNear is a lifesaver!" },
    { id: "t2", name: "Karan Desai", area: "Borivali", rating: 5, text: "Comparing providers by price and trust score made choosing so easy. No more guesswork." },
    { id: "t3", name: "Neha Kapoor", area: "Thane", rating: 5, text: "Transparent estimates, on-time technician and great support when I had a question." },
];

export default reviews;