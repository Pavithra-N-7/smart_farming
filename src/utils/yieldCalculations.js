/**
 * Intelligent Yield & Profit Calculation Engine
 */

export const calculateFinancials = (crop, landSize, farmingType, marketPriceOverride = null) => {
    if (!crop) return null;

    const acres = parseFloat(landSize) || 1;
    const isOrganic = farmingType?.toLowerCase() === 'organic';

    // 1. Dynamic Cost Breakdown (Percentages are industry standards for small/medium farms)
    // Organic usually has higher labor but lower pesticide/fertilizer costs
    const baseCostPerAcre = crop.cost_per_acre || 20000;

    const costs = {
        seeds: baseCostPerAcre * (isOrganic ? 0.15 : 0.12),
        fertilizer: baseCostPerAcre * (isOrganic ? 0.20 : 0.30),
        labor: baseCostPerAcre * (isOrganic ? 0.40 : 0.25),
        irrigation: baseCostPerAcre * 0.10,
        pesticides: baseCostPerAcre * (isOrganic ? 0.10 : 0.20),
        misc: baseCostPerAcre * 0.05
    };

    const totalCostPerAcre = Object.values(costs).reduce((a, b) => a + b, 0);
    const totalInvestment = totalCostPerAcre * acres;

    // 2. Yield Projection
    // expected_yield_range format: "15 - 20 Quintals/Acre"
    const yieldMatch = crop.expected_yield_range?.match(/(\d+)\s*-\s*(\d+)/);
    const minYield = yieldMatch ? parseFloat(yieldMatch[1]) : 10;
    const maxYield = yieldMatch ? parseFloat(yieldMatch[2]) : 15;
    const avgYield = (minYield + maxYield) / 2;

    const totalYield = avgYield * acres;

    // 3. Profit Analysis
    // Market Price (Estimated if not provided)
    // Roughly Profit / Yield if no explicit price is in data
    // Let's assume a standard markup for the "Expected Profit Range" in data
    const profitMatch = crop.profit_range?.match(/₹([\d,]+)\s*-\s*₹([\d,]+)/);
    const minProfit = profitMatch ? parseFloat(profitMatch[1].replace(/,/g, '')) : 20000;
    const maxProfit = profitMatch ? parseFloat(profitMatch[2].replace(/,/g, '')) : 40000;
    const avgProfitPerAcre = (minProfit + maxProfit) / 2;

    // Estimated Market Price per Quintal = (Profit + Cost) / Yield
    const estimatedMarketPrice = marketPriceOverride || ((avgProfitPerAcre + totalCostPerAcre) / avgYield);

    const revenue = totalYield * estimatedMarketPrice;
    const netProfit = revenue - totalInvestment;

    // 4. Break-even Analysis
    const breakEvenPrice = totalInvestment / totalYield;
    const breakEvenYield = totalInvestment / estimatedMarketPrice;

    // 5. Risk Level (Simplified logic)
    // High risk if low water availability vs crop needs, or off-season
    let riskLevel = 'Medium';
    if (crop.water === 'high' && !isOrganic) riskLevel = 'High';
    if (isOrganic) riskLevel = 'Low'; // Soil health focus

    return {
        costs,
        totalCostPerAcre,
        totalInvestment,
        avgYieldPerAcre: avgYield,
        totalYield,
        estimatedMarketPrice,
        revenue,
        netProfit,
        breakEvenPrice,
        breakEvenYield,
        riskLevel
    };
};

export const getMarketIntelligence = (crop, financials, lang = 'en') => {
    const isLoss = financials.netProfit < 0;

    const advice = {
        sellNow: !isLoss,
        storageAdvice: isLoss ? "Price is currently below your break-even point. Consider storage if possible." : "Market prices are favorable. Consider selling 70% of produce now.",
        mandiOption: "Check nearest APMC Mandi for current rates. Direct-to-retailer might yield 10% more profit.",
        mspInfo: crop.name?.toLowerCase().includes('rice') || crop.name?.toLowerCase().includes('wheat')
            ? "Government MSP support is available. Ensure your registration is active."
            : "No direct MSP for this crop category. Focus on quality grading to fetch better prices.",
        lossPrevention: "To reduce loss, optimize transport costs by bulk-selling with neighboring farmers."
    };

    return advice;
};
