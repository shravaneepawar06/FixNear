import { FaBolt, FaWrench, FaSnowflake, FaBroom, FaPaintRoller, FaHammer, FaTools, FaBug } from "react-icons/fa";

const services = [
    {
        id: "electrician", name: "Electrician", icon: FaBolt, color: "#f59e0b", startingPrice: 299, duration: "1 - 2 hrs", emergency: true,
        description: "Wiring, switchboards, fans, lighting and short-circuit repairs by licensed electricians."
    },
    {
        id: "plumbing", name: "Plumbing", icon: FaWrench, color: "#0ea5e9", startingPrice: 349, duration: "1 - 3 hrs", emergency: true,
        description: "Leak fixing, tap and pipe installation, drain cleaning and bathroom fittings."
    },
    {
        id: "ac-repair", name: "AC Repair", icon: FaSnowflake, color: "#06b6d4", startingPrice: 499, duration: "1 - 2 hrs", emergency: true,
        description: "AC servicing, gas refilling, installation and repair for all major brands."
    },
    {
        id: "home-cleaning", name: "Home Cleaning", icon: FaBroom, color: "#10b981", startingPrice: 799, duration: "3 - 5 hrs", emergency: false,
        description: "Deep cleaning for kitchens, bathrooms, sofas and complete homes."
    },
    {
        id: "painting", name: "Painting", icon: FaPaintRoller, color: "#8b5cf6", startingPrice: 1499, duration: "1 - 4 days", emergency: false,
        description: "Interior and exterior painting with waterproofing and texture finishes."
    },
    {
        id: "carpentry", name: "Carpentry", icon: FaHammer, color: "#b45309", startingPrice: 399, duration: "2 - 4 hrs", emergency: false,
        description: "Furniture repair, door and window fixing, modular assembly and custom woodwork."
    },
    {
        id: "appliance-repair", name: "Appliance Repair", icon: FaTools, color: "#ef4444", startingPrice: 449, duration: "1 - 2 hrs", emergency: true,
        description: "Washing machine, refrigerator, microwave and geyser repair at your doorstep."
    },
    {
        id: "pest-control", name: "Pest Control", icon: FaBug, color: "#16a34a", startingPrice: 899, duration: "2 - 3 hrs", emergency: false,
        description: "Safe treatment for cockroaches, termites, ants, mosquitoes and bed bugs."
    },
];

export default services;