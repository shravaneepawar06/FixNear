// Pricing rules for the Smart Price Estimator and the Booking page.
// price = problem price x size factor x severity factor (x 1.5 for emergency)
// The displayed range is about -10% to +15% of that price.

export const severityLevels = [
    { id: "minor", label: "Minor", note: "Small, simple fix", priceFactor: 1, timeFactor: 1 },
    { id: "moderate", label: "Moderate", note: "Needs extra work", priceFactor: 1.3, timeFactor: 1.4 },
    { id: "major", label: "Major", note: "Complex or serious", priceFactor: 1.7, timeFactor: 2 },
];

export const EMERGENCY_MULTIPLIER = 1.5;

export const pricingRules = {
    electrician: {
        sizeLabel: "Number of points / area",
        sizes: [
            { id: "s", label: "1 - 2 points", priceFactor: 1, timeFactor: 1 },
            { id: "m", label: "3 - 6 points", priceFactor: 1.6, timeFactor: 1.6 },
            { id: "l", label: "Whole home", priceFactor: 3, timeFactor: 3 },
        ],
        problems: [
            { id: "fan", label: "Fan / light fitting", price: 299, hours: 1 },
            { id: "switch", label: "Switchboard or socket repair", price: 399, hours: 1.5 },
            { id: "short", label: "Short circuit / power tripping", price: 599, hours: 2 },
            { id: "wiring", label: "Wiring or MCB replacement", price: 899, hours: 3 },
        ],
    },
    plumbing: {
        sizeLabel: "Work area",
        sizes: [
            { id: "s", label: "1 fixture / point", priceFactor: 1, timeFactor: 1 },
            { id: "m", label: "2 - 3 points", priceFactor: 1.6, timeFactor: 1.5 },
            { id: "l", label: "Full bathroom / kitchen", priceFactor: 2.8, timeFactor: 2.5 },
        ],
        problems: [
            { id: "tap", label: "Tap / shower fitting", price: 349, hours: 1 },
            { id: "leak", label: "Leak repair", price: 449, hours: 1.5 },
            { id: "drain", label: "Drain blockage", price: 599, hours: 2 },
            { id: "pipes", label: "Pipe replacement / fitting", price: 1199, hours: 4 },
        ],
    },
    "ac-repair": {
        sizeLabel: "Number of ACs",
        sizes: [
            { id: "s", label: "1 AC", priceFactor: 1, timeFactor: 1 },
            { id: "m", label: "2 ACs", priceFactor: 1.8, timeFactor: 1.8 },
            { id: "l", label: "3 or more ACs", priceFactor: 2.6, timeFactor: 2.6 },
        ],
        problems: [
            { id: "service", label: "General service", price: 499, hours: 1 },
            { id: "gas", label: "Gas refilling", price: 1799, hours: 1.5 },
            { id: "cooling", label: "Not cooling / water leakage", price: 799, hours: 2 },
            { id: "install", label: "Installation / uninstallation", price: 1499, hours: 2.5 },
        ],
    },
    "home-cleaning": {
        sizeLabel: "Home size",
        sizes: [
            { id: "s", label: "1 BHK", priceFactor: 1, timeFactor: 1 },
            { id: "m", label: "2 BHK", priceFactor: 1.5, timeFactor: 1.4 },
            { id: "l", label: "3 BHK", priceFactor: 2, timeFactor: 1.8 },
        ],
        problems: [
            { id: "bathroom", label: "Bathroom deep clean", price: 599, hours: 2 },
            { id: "kitchen", label: "Kitchen deep clean", price: 799, hours: 3 },
            { id: "sofa", label: "Sofa and carpet cleaning", price: 899, hours: 3 },
            { id: "full", label: "Full home deep clean", price: 1999, hours: 5 },
        ],
    },
    painting: {
        sizeLabel: "Home size",
        sizes: [
            { id: "s", label: "1 room", priceFactor: 1, timeFactor: 1 },
            { id: "m", label: "1 BHK", priceFactor: 2.2, timeFactor: 2.2 },
            { id: "l", label: "2 BHK", priceFactor: 3.5, timeFactor: 3.5 },
            { id: "xl", label: "3 BHK", priceFactor: 5, timeFactor: 5 },
        ],
        problems: [
            { id: "interior", label: "Interior wall painting", price: 1499, hours: 8 },
            { id: "exterior", label: "Exterior wall painting", price: 2499, hours: 10 },
            { id: "waterproof", label: "Waterproofing / damp treatment", price: 1999, hours: 8 },
            { id: "polish", label: "Wood / metal polish", price: 1299, hours: 6 },
        ],
    },
    carpentry: {
        sizeLabel: "Number of items",
        sizes: [
            { id: "s", label: "1 item", priceFactor: 1, timeFactor: 1 },
            { id: "m", label: "2 - 3 items", priceFactor: 1.7, timeFactor: 1.7 },
            { id: "l", label: "4 or more items", priceFactor: 2.6, timeFactor: 2.6 },
        ],
        problems: [
            { id: "door", label: "Door / window repair", price: 399, hours: 2 },
            { id: "assembly", label: "Furniture assembly", price: 499, hours: 2 },
            { id: "wardrobe", label: "Wardrobe / cabinet repair", price: 699, hours: 3 },
            { id: "custom", label: "Custom woodwork", price: 1499, hours: 6 },
        ],
    },
    "appliance-repair": {
        sizeLabel: "Number of appliances",
        sizes: [
            { id: "s", label: "1 appliance", priceFactor: 1, timeFactor: 1 },
            { id: "m", label: "2 appliances", priceFactor: 1.7, timeFactor: 1.7 },
            { id: "l", label: "3 or more", priceFactor: 2.4, timeFactor: 2.4 },
        ],
        problems: [
            { id: "washer", label: "Washing machine repair", price: 449, hours: 1.5 },
            { id: "fridge", label: "Refrigerator repair", price: 549, hours: 2 },
            { id: "geyser", label: "Microwave / geyser repair", price: 399, hours: 1.5 },
            { id: "purifier", label: "Water purifier / chimney", price: 349, hours: 1 },
        ],
    },
    "pest-control": {
        sizeLabel: "Home size",
        sizes: [
            { id: "s", label: "1 BHK", priceFactor: 1, timeFactor: 1 },
            { id: "m", label: "2 BHK", priceFactor: 1.4, timeFactor: 1.3 },
            { id: "l", label: "3 BHK", priceFactor: 1.8, timeFactor: 1.6 },
            { id: "xl", label: "Villa / bungalow", priceFactor: 2.6, timeFactor: 2.2 },
        ],
        problems: [
            { id: "mosquito", label: "Mosquito control", price: 699, hours: 1.5 },
            { id: "cockroach", label: "Cockroach / ant treatment", price: 899, hours: 2 },
            { id: "bedbug", label: "Bed bug treatment", price: 1299, hours: 3 },
            { id: "termite", label: "Termite treatment", price: 1799, hours: 3 },
        ],
    },
};

// First option of every dropdown, used when a service is selected
export function defaultSelection(serviceId) {
    const rule = pricingRules[serviceId];
    return { problemId: rule.problems[0].id, severityId: "minor", sizeId: rule.sizes[0].id };
}

function formatHours(h) {
    if (h < 1) return `${Math.max(Math.round((h * 60) / 5) * 5, 5)} mins`;
    if (h <= 8) {
        const x = Math.round(h * 2) / 2;
        return `${x} ${x === 1 ? "hr" : "hrs"}`;
    }
    const days = Math.ceil(h / 8);
    return `${days} ${days === 1 ? "day" : "days"}`;
}

const roundTo10 = (n) => Math.round(n / 10) * 10;

// Returns the estimated price range and duration, or null for an unknown service
export function calculateEstimate(serviceId, selection, emergency = false) {
    const rule = pricingRules[serviceId];
    if (!rule) return null;

    const problem = rule.problems.find((p) => p.id === selection.problemId) || rule.problems[0];
    const size = rule.sizes.find((s) => s.id === selection.sizeId) || rule.sizes[0];
    const severity = severityLevels.find((s) => s.id === selection.severityId) || severityLevels[0];

    let price = problem.price * size.priceFactor * severity.priceFactor;
    if (emergency) price *= EMERGENCY_MULTIPLIER;

    const hours = problem.hours * size.timeFactor * severity.timeFactor;

    return {
        problem,
        size,
        severity,
        emergency,
        min: roundTo10(price * 0.9),
        max: roundTo10(price * 1.15),
        duration: `${formatHours(hours)} - ${formatHours(hours * 1.5)}`,
    };
}