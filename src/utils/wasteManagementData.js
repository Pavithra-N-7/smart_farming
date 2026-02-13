/**
 * Agricultural Waste to Wealth Data
 * Dynamic recommendations for byproduct utilization.
 */

export const wasteData = {
    rice: {
        byproduct: "Rice Straw & Husk",
        methods: [
            {
                id: "mushroom",
                title: "Mushroom Cultivation",
                description: "Use rice straw as a substrate for growing oyster mushrooms.",
                setupCost: 5000, // per small unit
                incomePotential: 15000,
                materials: "Paddy straw, polybags, mushroom spawn, water",
                steps: [
                    "Chop straw into 2-3 inch pieces.",
                    "Soak in water and sterilize (boil or chemical).",
                    "Dry until moisture is 60-70%.",
                    "Fill polybags with layers of straw and spawn.",
                    "Keep in a dark, humid room for 15-20 days."
                ]
            },
            {
                id: "compost",
                title: "Vermicomposting",
                description: "Convert straw and husk into nutrient-rich organic fertilizer using earthworms.",
                setupCost: 2000,
                incomePotential: 8000,
                materials: "Straw, cow dung, earthworms (Eisenia fetida), pit/tank",
                steps: [
                    "Mix straw with cow dung (1:1 ratio).",
                    "Add mixture to a shaded pit.",
                    "Introduce earthworms after 10 days of partial decomposition.",
                    "Maintain moisture and cover with jute bags.",
                    "Harvest compost after 60-90 days."
                ]
            }
        ]
    },
    wheat: {
        byproduct: "Wheat Stalks & Chaff",
        methods: [
            {
                id: "animal_feed",
                title: "Enriched Animal Feed",
                description: "Treat wheat straw with urea/molasses to increase nutritional value for cattle.",
                setupCost: 1000,
                incomePotential: 5000, // savings on feed
                materials: "Straw, Urea, Molasses, Water",
                steps: [
                    "Chop straw into small pieces.",
                    "Dissolve urea in water (4% concentration).",
                    "Sprinkle over straw and mix thoroughly.",
                    "Store in an airtight silo or pit for 21 days.",
                    "Air before feeding to animals."
                ]
            },
            {
                id: "mulching",
                title: "Soil Mulching",
                description: "Spread straw over soil to retain moisture and suppress weeds.",
                setupCost: 0,
                incomePotential: 4000, // yield increase
                materials: "Raw wheat straw",
                steps: [
                    "Spread a 2-4 inch layer of straw around crops.",
                    "Focus on high-value vegetables or saplings.",
                    "Allows decomposition to enrich soil naturally."
                ]
            }
        ]
    },
    sugarcane: {
        byproduct: "Bagasse & Trash",
        methods: [
            {
                id: "biogas",
                title: "Mini-Biogas Plant",
                description: "Generate cooking gas from sugarcane trash and farm waste.",
                setupCost: 15000,
                incomePotential: 12000, // savings on LPG
                materials: "Sugar trash, slurry, digester tank",
                steps: [
                    "Shred sugarcane leaves and trash.",
                    "Feed into the biogas digester with water.",
                    "Maintain anaerobic conditions.",
                    "Collect gas for domestic use."
                ]
            }
        ]
    },
    cotton: {
        byproduct: "Cotton Stalks",
        methods: [
            {
                id: "biochar",
                title: "Biochar Production",
                description: "Produce high-purity carbon (biochar) for soil amendment via pyrolysis.",
                setupCost: 8000,
                incomePotential: 20000,
                materials: "Cotton stalks, Biochar kiln",
                steps: [
                    "Dry the stalks thoroughly.",
                    "Load into a low-oxygen kiln.",
                    "Heat until the stalks transform into char.",
                    "Crush and mix with soil to improve fertility."
                ]
            }
        ]
    },
    default: {
        byproduct: "General Farm Residue",
        methods: [
            {
                id: "compost_gen",
                title: "General Composting",
                description: "Standard composting for any green or brown farm waste.",
                setupCost: 500,
                incomePotential: 5000,
                materials: "Leaves, stems, kitchen waste, soil",
                steps: [
                    "Layer green waste (nitrogen) and brown waste (carbon).",
                    "Turn every 2 weeks to aerate.",
                    "Keep moist but not soaked.",
                    "Harvest in 3-4 months."
                ]
            }
        ]
    }
};

export const getWasteStrategy = (cropName) => {
    const key = cropName?.toLowerCase() || 'default';
    return wasteData[key] || wasteData.default;
};

export const getGovernmentInfo = () => {
    return {
        scheme: "PM-KUSUM & Soil Health Card Mission",
        subsidy: "Up to 50% subsidy on composting units and biogas plants in selected states.",
        market: "Biomass aggregators are buying paddy straw in Haryana/Punjab for power plants."
    };
};
