export const getSeason = () => {
    const month = new Date().getMonth();
    // 0=Jan, 1=Feb, ...
    if (month >= 5 && month <= 9) return "Kharif"; // June to Oct
    if (month >= 10 || month <= 2) return "Rabi";   // Nov to March
    return "Zaid";                                  // April to May
};
