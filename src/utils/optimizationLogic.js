// AI-powered optimization logic for profit improvement recommendations

/**
 * Get fertilizer optimization recommendations
 */
export function getFertilizerAlternatives(crop, farmingType, currentCosts) {
    const alternatives = [];

    if (farmingType.toLowerCase() === 'chemical') {
        // Suggest organic alternatives
        alternatives.push({
            type: 'Switch to Organic',
            description: 'Transition to organic farming for premium pricing',
            fertilizer: 'Vermicompost + Bio-fertilizers (Azotobacter, PSB)',
            costChange: -15, // % change
            yieldChange: -5,
            priceBonus: 30, // % premium for organic produce
            profitImpact: '+25%',
            implementation: 'Gradual transition over 2 seasons recommended',
            icon: '🌱'
        });

        // Suggest optimized chemical schedule
        alternatives.push({
            type: 'Optimized NPK Schedule',
            description: 'Split application reduces waste and improves efficiency',
            fertilizer: 'Split NPK doses with micro-nutrients',
            costChange: -10,
            yieldChange: +8,
            priceBonus: 0,
            profitImpact: '+18%',
            implementation: 'Apply in 3 split doses: basal, tillering, flowering',
            icon: '⚗️'
        });
    } else {
        // Suggest enhanced organic methods
        alternatives.push({
            type: 'Bio-Enhanced Organic',
            description: 'Add bio-fertilizers to boost organic yields',
            fertilizer: 'Vermicompost + Rhizobium + Mycorrhiza',
            costChange: +5,
            yieldChange: +15,
            priceBonus: 0,
            profitImpact: '+12%',
            implementation: 'Inoculate seeds before sowing',
            icon: '🦠'
        });

        alternatives.push({
            type: 'Green Manure Integration',
            description: 'Grow legumes between seasons to enrich soil naturally',
            fertilizer: 'Green manure (Dhaincha/Sunhemp) + reduced compost',
            costChange: -20,
            yieldChange: +5,
            priceBonus: 0,
            profitImpact: '+15%',
            implementation: 'Sow green manure 45 days before main crop',
            icon: '🍀'
        });
    }

    // Universal recommendation
    alternatives.push({
        type: 'Soil Testing Optimization',
        description: 'Apply fertilizers based on soil test results',
        fertilizer: 'Customized NPK based on soil analysis',
        costChange: -25,
        yieldChange: +10,
        priceBonus: 0,
        profitImpact: '+20%',
        implementation: 'Get soil tested every season, apply only what\'s needed',
        icon: '🔬'
    });

    return alternatives;
}

/**
 * Get alternative crop varieties with better profit potential
 */
export function getAlternativeCropVarieties(crop, season, state) {
    const varieties = [];
    const cropName = crop.name.toLowerCase();

    // High-Yielding Varieties (HYV) database
    const hvyDatabase = {
        'rice': [
            { name: 'Swarna', yield: '+20%', duration: '145 days', special: 'Flood tolerant', profit: '+25%' },
            { name: 'IR-64', yield: '+25%', duration: '120 days', special: 'Short duration', profit: '+30%' },
            { name: 'Pusa Basmati 1121', yield: '+15%', duration: '140 days', special: 'Premium export quality', profit: '+50%' }
        ],
        'wheat': [
            { name: 'HD-2967', yield: '+22%', duration: '145 days', special: 'Heat tolerant', profit: '+28%' },
            { name: 'PBW-343', yield: '+18%', duration: '150 days', special: 'Disease resistant', profit: '+24%' },
            { name: 'DBW-187', yield: '+25%', duration: '140 days', special: 'Rust resistant', profit: '+32%' }
        ],
        'cotton': [
            { name: 'Bt Cotton (Bollgard II)', yield: '+30%', duration: '160 days', special: 'Pest resistant', profit: '+40%' },
            { name: 'Suraj', yield: '+20%', duration: '165 days', special: 'Long staple', profit: '+35%' }
        ],
        'soybean': [
            { name: 'JS-335', yield: '+18%', duration: '95 days', special: 'High protein', profit: '+22%' },
            { name: 'JS-95-60', yield: '+25%', duration: '100 days', special: 'Disease resistant', profit: '+30%' }
        ],
        'maize': [
            { name: 'DHM-117', yield: '+28%', duration: '90 days', special: 'Drought tolerant', profit: '+35%' },
            { name: 'Vivek Hybrid-27', yield: '+22%', duration: '95 days', special: 'High grain quality', profit: '+28%' }
        ]
    };

    const cropVarieties = hvyDatabase[cropName] || [];

    cropVarieties.forEach(variety => {
        varieties.push({
            name: variety.name,
            yieldIncrease: variety.yield,
            duration: variety.duration,
            specialFeature: variety.special,
            profitIncrease: variety.profit,
            recommendation: `Recommended for ${season} season`,
            icon: '🌾'
        });
    });

    // If no specific varieties, add generic recommendation
    if (varieties.length === 0) {
        varieties.push({
            name: 'Consult Local Agricultural Office',
            yieldIncrease: '+15-25%',
            duration: 'Varies',
            specialFeature: 'Region-specific HYV available',
            profitIncrease: '+20-30%',
            recommendation: 'Visit nearest Krishi Vigyan Kendra for certified seeds',
            icon: '🏛️'
        });
    }

    return varieties;
}

/**
 * Get alternative crops for same season with better profit margins
 */
export function getAlternativeCrops(currentCrop, season, state, soilType) {
    const alternatives = [];

    // High-profit alternative crops by season
    const seasonalAlternatives = {
        'Kharif': [
            { name: 'Turmeric', profit: '₹80,000-1,20,000/acre', duration: '7-9 months', reason: 'High market demand, medicinal value' },
            { name: 'Ginger', profit: '₹1,00,000-1,50,000/acre', duration: '8-10 months', reason: 'Export potential, value addition possible' },
            { name: 'Arhar (Pigeon Pea)', profit: '₹45,000-65,000/acre', duration: '150-180 days', reason: 'Pulse demand, MSP support' }
        ],
        'Rabi': [
            { name: 'Garlic', profit: '₹70,000-1,00,000/acre', duration: '150-180 days', reason: 'High export value, storage advantage' },
            { name: 'Potato', profit: '₹60,000-90,000/acre', duration: '90-120 days', reason: 'Year-round demand, processing options' },
            { name: 'Mustard', profit: '₹40,000-55,000/acre', duration: '120-150 days', reason: 'Oil extraction, MSP available' }
        ],
        'Zaid': [
            { name: 'Watermelon', profit: '₹50,000-80,000/acre', duration: '80-90 days', reason: 'Summer demand, quick returns' },
            { name: 'Muskmelon', profit: '₹45,000-70,000/acre', duration: '75-85 days', reason: 'Premium pricing, export potential' },
            { name: 'Cucumber', profit: '₹35,000-55,000/acre', duration: '60-70 days', reason: 'Short duration, multiple harvests' }
        ]
    };

    const seasonCrops = seasonalAlternatives[season] || [];

    seasonCrops.forEach(alt => {
        alternatives.push({
            cropName: alt.name,
            profitRange: alt.profit,
            duration: alt.duration,
            advantage: alt.reason,
            suitability: 'Suitable for your region',
            icon: '💰'
        });
    });

    return alternatives.slice(0, 3); // Top 3 alternatives
}

/**
 * Calculate potential savings from optimization
 */
export function calculateOptimizationSavings(currentFinancials, optimization) {
    const currentProfit = currentFinancials.netProfit;
    const currentCost = currentFinancials.totalInvestment;

    // Apply optimization changes
    const costChange = currentCost * (optimization.costChange / 100);
    const yieldChange = currentFinancials.totalYield * (optimization.yieldChange / 100);
    const priceBonus = optimization.priceBonus || 0;

    const newCost = currentCost + costChange;
    const newYield = currentFinancials.totalYield + yieldChange;
    const newPrice = currentFinancials.estimatedMarketPrice * (1 + priceBonus / 100);
    const newRevenue = newYield * newPrice;
    const newProfit = newRevenue - newCost;

    return {
        currentProfit: Math.round(currentProfit),
        optimizedProfit: Math.round(newProfit),
        profitIncrease: Math.round(newProfit - currentProfit),
        percentageIncrease: Math.round(((newProfit - currentProfit) / currentProfit) * 100),
        costSavings: Math.round(-costChange),
        revenueIncrease: Math.round(newRevenue - currentFinancials.totalRevenue)
    };
}

/**
 * Get actionable profit improvement tips
 */
export function getProfitImprovementTips(crop, financials, farmingType) {
    const tips = [];

    // Cost reduction tips
    if (financials.costs.seeds > 5000) {
        tips.push({
            category: 'Cost Reduction',
            tip: 'Use farm-saved seeds',
            impact: 'Save ₹2,000-4,000 per acre',
            action: 'Select healthy plants, dry and store seeds properly',
            icon: '💡'
        });
    }

    if (financials.costs.labor > 8000) {
        tips.push({
            category: 'Labor Optimization',
            tip: 'Mechanize key operations',
            impact: 'Reduce labor cost by 30-40%',
            action: 'Rent equipment for sowing, harvesting through custom hiring centers',
            icon: '🚜'
        });
    }

    // Revenue enhancement tips
    tips.push({
        category: 'Revenue Enhancement',
        tip: 'Direct marketing to consumers',
        impact: 'Increase price realization by 20-30%',
        action: 'Join farmer producer organizations (FPO) or sell at farmer markets',
        icon: '🛒'
    });

    tips.push({
        category: 'Value Addition',
        tip: 'Process before selling',
        impact: 'Double your profit margin',
        action: 'Clean, grade, and pack produce. Consider minimal processing',
        icon: '📦'
    });

    // Timing tips
    tips.push({
        category: 'Market Timing',
        tip: 'Store and sell during off-season',
        impact: 'Get 40-60% higher prices',
        action: 'Use proper storage facilities, sell when market prices peak',
        icon: '📈'
    });

    // Government schemes
    tips.push({
        category: 'Government Support',
        tip: 'Utilize subsidy schemes',
        impact: 'Reduce input costs by 30-50%',
        action: 'Apply for PM-KISAN, soil health card, drip irrigation subsidies',
        icon: '🏛️'
    });

    // Intercropping
    if (crop.duration && parseInt(crop.duration) > 120) {
        tips.push({
            category: 'Intercropping',
            tip: 'Grow short-duration crops alongside',
            impact: 'Additional income of ₹15,000-25,000',
            action: 'Plant vegetables or pulses between rows of main crop',
            icon: '🌿'
        });
    }

    return tips;
}

/**
 * Get risk mitigation strategies
 */
export function getRiskMitigationStrategies(crop, financials) {
    return [
        {
            risk: 'Price Volatility',
            strategy: 'Contract Farming',
            benefit: 'Guaranteed price and buyer',
            action: 'Sign agreements with food processing companies or exporters'
        },
        {
            risk: 'Crop Failure',
            strategy: 'Crop Insurance',
            benefit: 'Financial protection against losses',
            action: 'Enroll in PM Fasal Bima Yojana (PMFBY)'
        },
        {
            risk: 'Market Uncertainty',
            strategy: 'Diversification',
            benefit: 'Spread risk across multiple crops',
            action: 'Allocate land to 2-3 different crops instead of monoculture'
        }
    ];
}
