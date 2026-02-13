export const farmingData = {
    states: [
        {
            name: "Maharashtra",
            districts: [
                { name: "Pune", lat: 18.5204, long: 73.8567 },
                { name: "Nashik", lat: 19.9975, long: 73.7898 },
                { name: "Nagpur", lat: 21.1458, long: 79.0882 },
                { name: "Aurangabad", lat: 19.8762, long: 75.3433 },
                { name: "Solapur", lat: 17.6599, long: 75.9064 },
                { name: "Thane", lat: 19.2183, long: 72.9781 },
                { name: "Satara", lat: 17.6805, long: 73.9803 },
                { name: "Kolhapur", lat: 16.7050, long: 74.2433 },
                { name: "Ahmednagar", lat: 19.0948, long: 74.7480 },
                { name: "Dhule", lat: 20.9042, long: 74.7749 }
            ],
            crops: {
                "Kharif": [
                    { name: "Rice", soil: ["alluvial", "loamy"], water: "high", description: "Requires standing water." },
                    { name: "Bajra", soil: ["black", "red"], water: "low", description: "Drought resistant, good for low rainfall areas." },
                    { name: "Soybean", soil: ["black", "loamy"], water: "medium", description: "Major cash crop in Maharashtra." },
                    { name: "Cotton", soil: ["black"], water: "medium", description: "White Gold, needs black soil." }
                ],
                "Rabi": [
                    { name: "Wheat", soil: ["loamy", "alluvial"], water: "medium", description: "Staple food, needs cool climate." },
                    { name: "Gram (Chana)", soil: ["black", "loamy"], water: "low", description: "Important pulse crop." },
                    { name: "Jowar", soil: ["black", "red"], water: "low", description: "Good for dryland farming." }
                ],
                "Zaid": [
                    { name: "Vegetables", soil: ["loamy"], water: "high", description: "Quick cash flow." },
                    { name: "Groundnut", soil: ["red", "loamy"], water: "medium", description: "Summer groundnut gives good yield with irrigation." }
                ]
            }
        },
        {
            name: "Punjab",
            districts: [
                { name: "Ludhiana", lat: 30.9010, long: 75.8573 },
                { name: "Amritsar", lat: 31.6340, long: 74.8723 },
                { name: "Jalandhar", lat: 31.3260, long: 75.5762 },
                { name: "Patiala", lat: 30.3398, long: 76.3869 },
                { name: "Bathinda", lat: 30.2110, long: 74.9455 },
                { name: "Hoshiarpur", lat: 31.5143, long: 75.9115 },
                { name: "Gurdaspur", lat: 32.0410, long: 75.4053 },
                { name: "Sangrur", lat: 30.2290, long: 75.8412 }
            ],
            crops: {
                "Kharif": [
                    { name: "Rice (Paddy)", soil: ["alluvial", "loamy"], water: "high", description: "Major crop, requires heavy irrigation." },
                    { name: "Maize", soil: ["loamy"], water: "medium", description: "Used for food and fodder." },
                    { name: "Cotton", soil: ["alluvial"], water: "medium", description: "Cotton belt of Punjab." }
                ],
                "Rabi": [
                    { name: "Wheat", soil: ["alluvial", "loamy"], water: "medium", description: "Wheat bowl of India." },
                    { name: "Mustard", soil: ["loamy", "sandy"], water: "low", description: "Oilseed crop." }
                ],
                "Zaid": [
                    { name: "Sunflower", soil: ["loamy"], water: "medium", description: "Short duration oilseed." },
                    { name: "Moong", soil: ["loamy"], water: "low", description: "Pulse crop between Wheat and Rice." }
                ]
            }
        },
        {
            name: "Gujarat",
            districts: [
                { name: "Ahmedabad", lat: 23.0225, long: 72.5714 },
                { name: "Surat", lat: 21.1702, long: 72.8311 },
                { name: "Vadodara", lat: 22.3072, long: 73.1812 },
                { name: "Rajkot", lat: 22.3039, long: 70.8022 },
                { name: "Bhavnagar", lat: 21.7645, long: 72.1519 },
                { name: "Jamnagar", lat: 22.4707, long: 70.0577 },
                { name: "Junagadh", lat: 21.5222, long: 70.4579 },
                { name: "Mehsana", lat: 23.5880, long: 72.3693 }
            ],
            crops: {
                "Kharif": [
                    { name: "Groundnut", soil: ["sandy", "loamy"], water: "medium", description: "Major oilseed producer." },
                    { name: "Cotton", soil: ["black"], water: "medium", description: "Leading cotton producer." },
                    { name: "Bajra", soil: ["sandy"], water: "low", description: "Staple food in rural areas." }
                ],
                "Rabi": [
                    { name: "Wheat", soil: ["loamy"], water: "medium", description: "Grown in irrigated areas." },
                    { name: "Mustard", soil: ["sandy", "loamy"], water: "low", description: "Rabi oilseed." },
                    { name: "Cumin (Jeera)", soil: ["sandy"], water: "low", description: "High value spice crop." }
                ],
                "Zaid": [
                    { name: "Bajra", soil: ["sandy"], water: "medium", description: "Summer bajra for fodder/grain." }
                ]
            }
        },
        {
            name: "Tamil Nadu",
            // Comprehensive list of districts from TN Govt source with approx Lat/Long for Weather API
            districts: [
                { name: "Ariyalur", lat: 11.1401, long: 79.0786 },
                { name: "Chengalpattu", lat: 12.6961, long: 79.9697 },
                { name: "Chennai", lat: 13.0827, long: 80.2707 },
                { name: "Coimbatore", lat: 11.0168, long: 76.9558 },
                { name: "Cuddalore", lat: 11.7480, long: 79.7714 },
                { name: "Dharmapuri", lat: 12.1211, long: 78.1582 },
                { name: "Dindigul", lat: 10.3673, long: 77.9803 },
                { name: "Erode", lat: 11.3410, long: 77.7172 },
                { name: "Kallakurichi", lat: 11.7384, long: 78.9634 },
                { name: "Kancheepuram", lat: 12.8185, long: 79.6947 },
                { name: "Kanyakumari", lat: 8.0883, long: 77.5385 },
                { name: "Karur", lat: 10.9601, long: 78.0766 },
                { name: "Krishnagiri", lat: 12.5186, long: 78.2137 },
                { name: "Madurai", lat: 9.9252, long: 78.1198 },
                { name: "Mayiladuthurai", lat: 11.1075, long: 79.6524 },
                { name: "Nagapattinam", lat: 10.7672, long: 79.8431 },
                { name: "Namakkal", lat: 11.2189, long: 78.1675 },
                { name: "Nilgiris", lat: 11.4116, long: 76.6955 },
                { name: "Perambalur", lat: 11.2358, long: 78.8665 },
                { name: "Pudukkottai", lat: 10.3797, long: 78.8208 },
                { name: "Ramanathapuram", lat: 9.3639, long: 78.8395 },
                { name: "Ranipet", lat: 12.9246, long: 79.3340 },
                { name: "Salem", lat: 11.6643, long: 78.1460 },
                { name: "Sivaganga", lat: 9.8433, long: 78.4809 },
                { name: "Tenkasi", lat: 8.9594, long: 77.3129 },
                { name: "Thanjavur", lat: 10.7870, long: 79.1378 },
                { name: "Theni", lat: 10.0104, long: 77.4768 },
                { name: "Thoothukudi", lat: 8.7642, long: 78.1348 },
                { name: "Tiruchirappalli", lat: 10.7905, long: 78.7047 },
                { name: "Tirunelveli", lat: 8.7139, long: 77.7567 },
                { name: "Tirupathur", lat: 12.4925, long: 78.5678 },
                { name: "Tiruppur", lat: 11.1085, long: 77.3411 },
                { name: "Tiruvallur", lat: 13.1430, long: 79.9126 },
                { name: "Tiruvannamalai", lat: 12.2286, long: 79.0756 },
                { name: "Tiruvarur", lat: 10.7661, long: 79.6378 },
                { name: "Vellore", lat: 12.9165, long: 79.1325 },
                { name: "Viluppuram", lat: 11.9401, long: 79.5055 },
                { name: "Virudhunagar", lat: 9.5680, long: 77.9624 }
            ],
            crops: {
                "Kharif": [ // Maps to: Kuruvai / Kar / Sornavari (June - Oct)
                    { name: "Rice (Kuruvai)", soil: ["alluvial", "clay"], water: "high", description: "Short duration paddy, key for Delta districts." },
                    { name: "Cotton", soil: ["black", "loamy"], water: "medium", description: "Summer irrigated cotton in some zones." },
                    { name: "Groundnut", soil: ["red", "loamy"], water: "medium", description: "Rainfed/Irrigated groundnut." },
                    { name: "Ragi", soil: ["red", "loamy"], water: "low", description: "Major millet crop." }
                ],
                "Rabi": [ // Maps to: Samba / Thaladi / Pishanam (Aug - Jan)
                    { name: "Rice (Samba)", soil: ["alluvial", "clay"], water: "high", description: "Main long duration paddy crop." },
                    { name: "Maize", soil: ["red", "black"], water: "medium", description: "Major commercial crop in Perambalur/Dindigul." },
                    { name: "Sorghum (Cholam)", soil: ["black", "red"], water: "low", description: "Fodder and grain crop." },
                    { name: "Pulses (Blackgram/Greengram)", soil: ["black", "loamy"], water: "low", description: "Rice fallow pulses in Delta." }
                ],
                "Zaid": [ // Maps to: Navarai / Kodai (Jan - May)
                    { name: "Gingelly (Sesame)", soil: ["red", "sandy"], water: "low", description: "Drought tolerant oilseed." },
                    { name: "Rice (Navarai)", soil: ["alluvial"], water: "high", description: "Summer paddy where water is available." },
                    { name: "Watermelon", soil: ["sandy"], water: "medium", description: "Short duration summer crop." }
                ]
            }
        },
        {
            name: "Andhra Pradesh",
            districts: ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Kadapa", "Tirupati", "Anantapur", "Srikakulam"],
            crops: {
                "Kharif": [{ name: "Rice", soil: ["alluvial", "clay"], water: "high", description: "Main stable food." }, { name: "Cotton", soil: ["black"], water: "medium", description: "Major cash crop." }],
                "Rabi": [{ name: "Tobacco", soil: ["black", "red"], water: "medium", description: "High export value." }, { name: "Chillies", soil: ["black", "loamy"], water: "medium", description: "Guntur Chillies." }],
                "Zaid": [{ name: "Groundnut", soil: ["red"], water: "medium", description: "Oil seed." }]
            }
        },
        {
            name: "Telangana",
            districts: ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Khammam", "Nalgonda", "Mahbubnagar", "Adilabad"],
            crops: {
                "Kharif": [{ name: "Rice", soil: ["clay", "loamy"], water: "high", description: "Telangana Sona." }, { name: "Cotton", soil: ["black"], water: "medium", description: "Extensively grown." }, { name: "Maize", soil: ["red"], water: "medium", description: "Poultry feed." }],
                "Rabi": [{ name: "Groundnut", soil: ["red", "sandy"], water: "medium", description: "Pre-summer crop." }, { name: "Bengal Gram", soil: ["black"], water: "low", description: "Pulse crop." }],
                "Zaid": [{ name: "Vegetables", soil: ["sandy"], water: "high", description: "Short duration." }]
            }
        },
        {
            name: "Karnataka",
            districts: ["Bengaluru", "Mysuru", "Hubli", "Dharwad", "Mangaluru", "Belagavi", "Gulbarga", "Ballari", "Vijayapura"],
            crops: {
                "Kharif": [{ name: "Ragi", soil: ["red"], water: "low", description: "Staple millet." }, { name: "Rice", soil: ["clay"], water: "high", description: "Tunga Bhadra belt." }, { name: "Sugarcane", soil: ["loamy"], water: "high", description: "Sugar belt." }],
                "Rabi": [{ name: "Jowar", soil: ["black"], water: "low", description: "North Karnataka staple." }, { name: "Sunflower", soil: ["black"], water: "medium", description: "Oilseed." }],
                "Zaid": [{ name: "Groundnut", soil: ["red"], water: "medium", description: "Summer crop." }]
            }
        },
        {
            name: "Kerala",
            districts: ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kannur", "Kollam", "Palakkad", "Alappuzha", "Kottayam"],
            crops: {
                "Kharif": [{ name: "Rice (Virippu)", soil: ["alluvial", "clay"], water: "high", description: "Monsoon paddy." }, { name: "Coconut", soil: ["sandy", "loamy"], water: "medium", description: "Perennial crop." }, { name: "Rubber", soil: ["laterite"], water: "high", description: "Plantation crop." }],
                "Rabi": [{ name: "Rice (Mundakan)", soil: ["clay"], water: "high", description: "Winter paddy." }, { name: "Pepper", soil: ["loamy"], water: "high", description: "Spice." }],
                "Zaid": [{ name: "Rice (Puncha)", soil: ["clay"], water: "high", description: "Summer paddy." }, { name: "Banana", soil: ["loamy"], water: "high", description: "Fruit crop." }]
            }
        },
        {
            name: "Madhya Pradesh",
            districts: ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain", "Sagar", "Rewa", "Satna"],
            crops: {
                "Kharif": [{ name: "Soybean", soil: ["black"], water: "medium", description: "Soya state of India." }, { name: "Paddy", soil: ["clay"], water: "high", description: "Eastern MP." }],
                "Rabi": [{ name: "Wheat", soil: ["loamy"], water: "medium", description: "Premium Sharbati Wheat." }, { name: "Gram", soil: ["loamy"], water: "low", description: "Pulse." }],
                "Zaid": [{ name: "Moong", soil: ["sandy"], water: "low", description: "Summer pulse." }]
            }
        },
        {
            name: "Uttar Pradesh",
            districts: ["Lucknow", "Kanpur", "Varanasi", "Agra", "Meerut", "Prayagraj", "Bareilly", "Aligarh", "Moradabad"],
            crops: {
                "Kharif": [{ name: "Rice", soil: ["alluvial"], water: "high", description: "Major kharif crop." }, { name: "Sugarcane", soil: ["loamy"], water: "high", description: "Leading producer." }],
                "Rabi": [{ name: "Wheat", soil: ["alluvial"], water: "medium", description: "Top wheat producer." }, { name: "Mustard", soil: ["loamy"], water: "low", description: "Oilseed." }],
                "Zaid": [{ name: "Mentha", soil: ["sandy"], water: "medium", description: "Cash crop." }, { name: "Cucurbits", soil: ["sandy"], water: "high", description: "Melons." }]
            }
        },
        {
            name: "Rajasthan",
            districts: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner", "Ajmer", "Bhilwara", "Alwar"],
            crops: {
                "Kharif": [{ name: "Bajra", soil: ["sandy"], water: "low", description: "Staple food." }, { name: "Guar", soil: ["sandy"], water: "low", description: "Industrial gum." }],
                "Rabi": [{ name: "Mustard", soil: ["loamy"], water: "low", description: "Leading producer." }, { name: "Wheat", soil: ["loamy"], water: "medium", description: "Irrigated areas." }],
                "Zaid": [{ name: "Fodder", soil: ["sandy"], water: "medium", description: "Animal feed." }]
            }
        },
        {
            name: "West Bengal",
            districts: ["Kolkata", "Howrah", "Darjeeling", "Siliguri", "Asansol", "Durgapur", "Bardhaman", "Malda"],
            crops: {
                "Kharif": [{ name: "Rice (Aus/Aman)", soil: ["alluvial"], water: "high", description: "Rice bowl." }, { name: "Jute", soil: ["loamy"], water: "high", description: "Golden fibre." }],
                "Rabi": [{ name: "Potato", soil: ["sandy loamy"], water: "medium", description: "Major cash crop." }, { name: "Mustard", soil: ["loamy"], water: "low", description: "Oilseed." }],
                "Zaid": [{ name: "Rice (Boro)", soil: ["clay"], water: "high", description: "Summer rice." }]
            }
        },
        {
            name: "Bihar",
            districts: ["Patna", "Gaya", "Muzaffarpur", "Bhagalpur", "Darbhanga", "Purnia", "Begusarai"],
            crops: {
                "Kharif": [{ name: "Rice", soil: ["alluvial"], water: "high", description: "Main crop." }, { name: "Maize", soil: ["loamy"], water: "medium", description: "Growing rapidly." }],
                "Rabi": [{ name: "Wheat", soil: ["loamy"], water: "medium", description: "Rabi staple." }, { name: "Lentil", soil: ["loamy"], water: "low", description: "Pulse." }],
                "Zaid": [{ name: "Maize", soil: ["loamy"], water: "medium", description: "Spring maize." }]
            }
        },
        {
            name: "Odisha",
            districts: ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Puri", "Balasore"],
            crops: {
                "Kharif": [{ name: "Rice", soil: ["red", "laterite"], water: "high", description: "Staple food." }, { name: "Ragi", soil: ["red"], water: "low", description: "Tribal staple." }],
                "Rabi": [{ name: "Green gram", soil: ["loamy"], water: "low", description: "Rice fallow pulse." }, { name: "Groundnut", soil: ["sandy"], water: "medium", description: "Coastal areas." }],
                "Zaid": [{ name: "Vegetables", soil: ["loamy"], water: "high", description: "Summer veggies." }]
            }
        },
        {
            name: "Haryana",
            districts: ["Gurugram", "Faridabad", "Panipat", "Ambala", "Hisar", "Karnal", "Sonipat"],
            crops: {
                "Kharif": [{ name: "Rice (Basmati)", soil: ["loamy"], water: "high", description: "Export quality." }, { name: "Cotton", soil: ["loamy"], water: "medium", description: "Fibre crop." }],
                "Rabi": [{ name: "Wheat", soil: ["loamy"], water: "medium", description: "Wheat bowl." }, { name: "Mustard", soil: ["sandy"], water: "low", description: "Oilseed." }],
                "Zaid": [{ name: "Sunflower", soil: ["loamy"], water: "medium", description: "Oilseed." }]
            }
        },
        {
            name: "Assam",
            districts: ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tinsukia", "Tezpur"],
            crops: {
                "Kharif": [{ name: "Rice (Sali)", soil: ["alluvial"], water: "high", description: "Winter rice." }, { name: "Tea", soil: ["acidic"], water: "high", description: "Major plantation." }],
                "Rabi": [{ name: "Rice (Boro)", soil: ["alluvial"], water: "high", description: "Summer rice." }, { name: "Mustard", soil: ["loamy"], water: "low", description: "Oilseed." }],
                "Zaid": [{ name: "Jute", soil: ["loamy"], water: "high", description: "Fibre crop." }]
            }
        },
        {
            name: "Chhattisgarh",
            districts: ["Raipur", "Bhilai", "Bilaspur", "Korba", "Durg", "Rajnandgaon", "Jagdalpur"],
            crops: {
                "Kharif": [{ name: "Rice", soil: ["red", "yellow"], water: "high", description: "Rice bowl of Central India." }],
                "Rabi": [{ name: "Gram", soil: ["loamy"], water: "low", description: "Pulse." }, { name: "Linseed", soil: ["loamy"], water: "low", description: "Oilseed." }],
                "Zaid": [{ name: "Sunflower", soil: ["loamy"], water: "medium", description: "Oilseed." }]
            }
        },
        {
            name: "Jharkhand",
            districts: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Hazaribagh", "Deoghar"],
            crops: {
                "Kharif": [{ name: "Rice", soil: ["red"], water: "high", description: "Rainfed." }, { name: "Maize", soil: ["red"], water: "medium", description: "Uplands." }],
                "Rabi": [{ name: "Wheat", soil: ["loamy"], water: "medium", description: "Irrigated areas." }, { name: "Gram", soil: ["loamy"], water: "low", description: "Pulse." }],
                "Zaid": [{ name: "Vegetables", soil: ["loamy"], water: "high", description: "Local market." }]
            }
        },
        {
            name: "Uttarakhand",
            districts: ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rudrapur", "Nainital"],
            crops: {
                "Kharif": [{ name: "Rice", soil: ["loamy"], water: "high", description: "Basmati in plains." }, { name: "Ragi", soil: ["rocky"], water: "low", description: "Hills." }],
                "Rabi": [{ name: "Wheat", soil: ["loamy"], water: "medium", description: "Plains." }, { name: "Barley", soil: ["rocky"], water: "low", description: "Hills." }],
                "Zaid": [{ name: "Vegetables", soil: ["loamy"], water: "high", description: "Off-season veg." }]
            }
        },
        {
            name: "Himachal Pradesh",
            districts: ["Shimla", "Dharamshala", "Mandi", "Solan", "Kullu", "Chamba"],
            crops: {
                "Kharif": [{ name: "Maize", soil: ["loamy"], water: "medium", description: "Staple." }, { name: "Rice", soil: ["clay"], water: "high", description: "Valleys." }],
                "Rabi": [{ name: "Wheat", soil: ["loamy"], water: "medium", description: "Lower hills." }, { name: "Barley", soil: ["rocky"], water: "low", description: "Higher hills." }],
                "Zaid": [{ name: "Apple", soil: ["loamy"], water: "medium", description: "Major fruit economy (Perennial)." }]
            }
        },
        {
            name: "Arunachal Pradesh",
            districts: [
                { name: "Itanagar", lat: 27.0844, long: 93.6053 },
                { name: "Tawang", lat: 27.5851, long: 91.8594 },
                { name: "Pasighat", lat: 28.0620, long: 95.3265 }
            ],
            crops: {
                "Kharif": [{ name: "Rice", soil: ["loamy"], water: "high" }],
                "Rabi": [{ name: "Mustard", soil: ["loamy"], water: "low" }],
                "Zaid": [{ name: "Pineapple", soil: ["acidic"], water: "medium" }]
            }
        },
        {
            name: "Sikkim",
            districts: [
                { name: "Gangtok", lat: 27.3314, long: 88.6138 },
                { name: "Namchi", lat: 27.1675, long: 88.3582 }
            ],
            crops: {
                "Kharif": [{ name: "Cardamom", soil: ["loamy"], water: "medium" }],
                "Rabi": [{ "name": "Buckwheat", "soil": ["rocky"], "water": "low" }]
            }
        },
        {
            name: "Jammu & Kashmir",
            districts: [
                { name: "Srinagar", lat: 34.0837, long: 74.7973 },
                { name: "Jammu", lat: 32.7266, long: 74.8570 }
            ],
            crops: {
                "Kharif": [{ name: "Rice", soil: ["alluvial"], water: "high" }],
                "Rabi": [{ name: "Saffron", soil: ["loamy"], water: "medium" }]
            }
        },
        {
            name: "Delhi",
            districts: [{ name: "New Delhi", lat: 28.6139, long: 77.2090 }],
            crops: {
                "Kharif": [{ name: "Vegetables", soil: ["alluvial"], water: "high" }]
            }
        },
        {
            name: "Ladakh",
            districts: [{ name: "Leh", lat: 34.1526, long: 77.5770 }],
            crops: {
                "Kharif": [{ name: "Barley", soil: ["rocky"], water: "low" }]
            }
        }
    ]
};

export const getSeason = () => {
    const month = new Date().getMonth();
    // 0=Jan, 1=Feb, ...
    if (month >= 5 && month <= 9) return "Kharif"; // June to Oct
    if (month >= 10 || month <= 2) return "Rabi";   // Nov to March
    return "Zaid";                                  // April to May
};
