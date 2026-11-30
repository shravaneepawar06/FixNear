// Demo Trust Score (0-100) from five factors:
//   Rating (40) + Completed jobs (20) + Reviews (15) + Verified (10) + Punctuality (15)
export function getTrustBreakdown(p) {
    return [
        { label: "Customer rating", value: (p.rating / 5) * 40, max: 40 },
        { label: "Completed jobs", value: Math.min(p.completedJobs / 500, 1) * 20, max: 20 },
        { label: "Customer reviews", value: Math.min(p.reviewCount / 200, 1) * 15, max: 15 },
        { label: "Verification", value: p.verified ? 10 : 0, max: 10 },
        { label: "Punctuality", value: (p.punctuality / 100) * 15, max: 15 },
    ];
}

export function calculateTrustScore(p) {
    const total = getTrustBreakdown(p).reduce((sum, item) => sum + item.value, 0);
    return Math.round(total);
}