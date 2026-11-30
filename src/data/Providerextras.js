// Extra details used on the Provider Details page.
// factor x provider's starting price = price of each service they offer.
export const servicesOffered = {
    electrician: [
        { name: "Fan / light installation", factor: 1 },
        { name: "Switchboard repair", factor: 1.2 },
        { name: "Short-circuit fixing", factor: 1.5 },
        { name: "Full home wiring check", factor: 2.5 },
    ],
    plumbing: [
        { name: "Tap / shower fitting", factor: 1 },
        { name: "Leak repair", factor: 1.3 },
        { name: "Drain unblocking", factor: 1.6 },
        { name: "Bathroom pipe fitting", factor: 3 },
    ],
    "ac-repair": [
        { name: "AC general service", factor: 1 },
        { name: "Gas refilling", factor: 2 },
        { name: "Cooling issue repair", factor: 1.8 },
        { name: "Installation / uninstallation", factor: 2.4 },
    ],
    "home-cleaning": [
        { name: "Kitchen deep clean", factor: 1 },
        { name: "Bathroom deep clean", factor: 0.8 },
        { name: "Sofa and carpet cleaning", factor: 1.2 },
        { name: "Full home deep clean", factor: 3 },
    ],
    painting: [
        { name: "Single room painting", factor: 1 },
        { name: "Full interior painting", factor: 5 },
        { name: "Exterior painting", factor: 6 },
        { name: "Waterproofing", factor: 3 },
    ],
    carpentry: [
        { name: "Door / window repair", factor: 1 },
        { name: "Furniture assembly", factor: 1.3 },
        { name: "Wardrobe / cabinet repair", factor: 1.8 },
        { name: "Custom woodwork", factor: 4 },
    ],
    "appliance-repair": [
        { name: "Washing machine repair", factor: 1 },
        { name: "Refrigerator repair", factor: 1.3 },
        { name: "Microwave / geyser repair", factor: 1.1 },
        { name: "Annual maintenance plan", factor: 2.5 },
    ],
    "pest-control": [
        { name: "Cockroach treatment", factor: 1 },
        { name: "Termite treatment", factor: 2.5 },
        { name: "Bed bug treatment", factor: 1.8 },
        { name: "Mosquito control", factor: 1.2 },
    ],
};

// Before / After gallery (seed picks a demo photo)
export const gallery = {
    electrician: [{ title: "Switchboard upgrade", image: "/images/switchboard.png", seed: "fixnear-elec-1" }, { title: "Living room lighting", image: "/images/livingroom.png", seed: "fixnear-elec-2" }],
    plumbing: [{ title: "Bathroom pipe replacement", seed: "fixnear-plumb-1" }, { title: "Kitchen sink fitting", seed: "fixnear-plumb-2" }],
    "ac-repair": [{ title: "Split AC deep service", image: "/images/splitAC.png", seed: "fixnear-ac-1" }, { title: "New AC installation", image: "/images/NewAC.png", seed: "fixnear-ac-2" }],
    "home-cleaning": [{ title: "Kitchen deep clean", seed: "fixnear-clean-1" }, { title: "Sofa restoration", seed: "fixnear-clean-2" }],
    painting: [{ title: "Bedroom repaint", seed: "fixnear-paint-1" }, { title: "Exterior wall finish", seed: "fixnear-paint-2" }],
    carpentry: [{ title: "Wardrobe repair", seed: "fixnear-wood-1" }, { title: "Custom shelf build", seed: "fixnear-wood-2" }],
    "appliance-repair": [{ title: "Washing machine restoration", seed: "fixnear-appl-1" }, { title: "Refrigerator repair", seed: "fixnear-appl-2" }],
    "pest-control": [{ title: "Kitchen pest treatment", seed: "fixnear-pest-1" }, { title: "Balcony termite control", seed: "fixnear-pest-2" }],
};

export const timeSlots = ["9 AM - 12 PM", "12 PM - 3 PM", "3 PM - 6 PM", "6 PM - 8 PM"];