export const DISEASE_DATA = {
    "Rice": [
        {
            "id": "rice_blast",
            "name": "Rice Blast",
            "type": "Fungal",
            "symptoms": "Spindle-shaped spots on leaves with gray centers and brown margins. Lesions on neck cause lodging. Prevents grain filling and reduces yield significantly.",
            "solutions": {
                "organic": "Spray Neem oil (3%) or apply Pseudomonas fluorescens as seed treatment. Use Trichoderma viride as soil application.",
                "chemical": "Spray Tricyclazole (0.6g/L) or Carbendazim (1g/L) at first sign of spots. Repeat after 10-15 days if needed."
            },
            "prevention": "Use resistant varieties like Pusa Basmati 1121. Avoid excessive Nitrogen fertilizer. Maintain proper water levels. Remove infected plant debris."
        },
        {
            "id": "bacterial_blight",
            "name": "Bacterial Leaf Blight",
            "type": "Bacterial",
            "symptoms": "Yellowish-green wavy streaks starting from leaf tips. Leaves turn straw-colored and wilt. Milky bacterial ooze visible in morning.",
            "solutions": {
                "organic": "Spray fresh cow dung extract (5%) or use bio-control agents like Bacillus subtilis. Apply copper-based organic fungicides.",
                "chemical": "Spray Streptocycline (0.1g/L) mixed with Copper Oxychloride (2g/L). Apply at tillering and booting stages."
            },
            "prevention": "Balanced fertilizer application. Clean field bunds. Drain fields for 2-3 days if infected. Use disease-free seeds."
        },
        {
            "id": "brown_spot",
            "name": "Brown Spot",
            "type": "Fungal",
            "symptoms": "Circular brown spots with yellow halo on leaves. Spots may coalesce causing leaf death. Affects grain quality and weight.",
            "solutions": {
                "organic": "Seed treatment with Trichoderma. Foliar spray of Neem oil (2%) at 15-day intervals.",
                "chemical": "Spray Mancozeb (2g/L) or Propiconazole (1ml/L) at disease appearance. Repeat twice at 10-day intervals."
            },
            "prevention": "Apply adequate potassium fertilizer. Use certified seeds. Avoid water stress. Practice crop rotation."
        },
        {
            "id": "sheath_blight",
            "name": "Sheath Blight",
            "type": "Fungal",
            "symptoms": "Oval or elliptical greenish-gray lesions on leaf sheaths near water line. Lesions expand and merge, causing lodging.",
            "solutions": {
                "organic": "Apply Pseudomonas fluorescens at tillering stage. Use Trichoderma viride as soil application.",
                "chemical": "Spray Hexaconazole (2ml/L) or Validamycin (2ml/L) at early infection stage. Focus on lower leaf sheaths."
            },
            "prevention": "Avoid excessive nitrogen. Maintain proper plant spacing. Drain water periodically. Remove infected stubbles."
        },
        {
            "id": "stem_borer",
            "name": "Stem Borer",
            "type": "Pest",
            "symptoms": "Dead hearts in vegetative stage. White ears in reproductive stage. Holes in stem with frass. Reduced tillering.",
            "solutions": {
                "organic": "Release egg parasitoid Trichogramma japonicum. Apply Neem seed kernel extract (5%). Hand-pick and destroy egg masses.",
                "chemical": "Apply Cartap Hydrochloride (2g/L) or Chlorantraniliprole (0.3ml/L) at early infestation."
            },
            "prevention": "Remove stubbles after harvest. Avoid staggered planting. Use pheromone traps. Maintain clean bunds."
        },
        {
            "id": "tungro",
            "name": "Tungro Virus",
            "type": "Viral",
            "symptoms": "Yellow or orange-yellow discoloration of leaves. Stunted growth. Reduced tillering. Transmitted by green leafhoppers.",
            "solutions": {
                "organic": "Remove and destroy infected plants immediately. Control vector using Neem oil spray (3%).",
                "chemical": "No direct cure. Control leafhopper vectors with Imidacloprid (0.5ml/L) or Thiamethoxam (0.2g/L)."
            },
            "prevention": "Use resistant varieties. Control leafhopper population. Remove infected plants. Avoid planting near infected fields."
        }
    ],
    "Wheat": [
        {
            "id": "wheat_rust",
            "name": "Leaf Rust (Brown Rust)",
            "type": "Fungal",
            "symptoms": "Small, round, orange-to-brown pustules on leaf surface. Pustules rupture releasing rust-colored spores. Reduces photosynthetic area significantly.",
            "solutions": {
                "organic": "Dust with Sulfur powder or spray liquid seaweed extract to boost plant immunity. Use garlic extract spray.",
                "chemical": "Apply Propiconazole (1ml/L) or Tebuconazole (1g/L). Spray at first appearance and repeat after 15 days."
            },
            "prevention": "Early sowing. Avoid late irrigation. Use rust-resistant cultivars like HD 2967, PBW 343. Remove volunteer wheat plants."
        },
        {
            "id": "yellow_rust",
            "name": "Yellow Rust (Stripe Rust)",
            "type": "Fungal",
            "symptoms": "Yellow-orange pustules in stripes on leaves. Appears in cool, humid conditions. Can cause 100% yield loss if severe.",
            "solutions": {
                "organic": "Apply Trichoderma-based bio-fungicides. Spray Neem oil (2%) mixed with garlic extract.",
                "chemical": "Spray Propiconazole (0.1%) or Tebuconazole (0.1%) at disease initiation. Two sprays at 15-day intervals."
            },
            "prevention": "Grow resistant varieties. Timely sowing. Balanced fertilization. Remove alternate hosts like barley grass."
        },
        {
            "id": "powdery_mildew",
            "name": "Powdery Mildew",
            "type": "Fungal",
            "symptoms": "White powdery growth on leaves, stems, and ears. Leaves become yellow and dry. Favored by high humidity and moderate temperature.",
            "solutions": {
                "organic": "Spray milk solution (1:9 milk to water ratio). Use sulfur dust or Neem oil (2%).",
                "chemical": "Apply Sulfex (2g/L) or Hexaconazole (1ml/L). Spray at early disease stage."
            },
            "prevention": "Avoid excessive nitrogen. Ensure proper air circulation. Use resistant varieties. Avoid overhead irrigation."
        },
        {
            "id": "karnal_bunt",
            "name": "Karnal Bunt",
            "type": "Fungal",
            "symptoms": "Partial conversion of grain into black powdery mass with fishy odor. Affects grain quality and marketability.",
            "solutions": {
                "organic": "Seed treatment with Trichoderma viride. Hot water treatment of seeds at 44°C for 4 hours.",
                "chemical": "Seed treatment with Tebuconazole (2g/kg seed). Foliar spray of Propiconazole (0.1%) at boot stage."
            },
            "prevention": "Use disease-free certified seeds. Avoid late sowing. Crop rotation with non-host crops. Deep plowing."
        },
        {
            "id": "aphids_wheat",
            "name": "Wheat Aphids",
            "type": "Pest",
            "symptoms": "Clusters of small green/black insects on leaves and ears. Sticky honeydew on plants. Yellowing and curling of leaves.",
            "solutions": {
                "organic": "Spray Neem oil (1500ppm) or soap water solution. Introduce natural predators like ladybugs.",
                "chemical": "Apply Dimethoate (2ml/L) or Imidacloprid (0.5ml/L) when infestation exceeds threshold."
            },
            "prevention": "Timely sowing. Avoid excessive nitrogen. Use yellow sticky traps. Conserve natural enemies."
        }
    ],
    "Cotton": [
        {
            "id": "boll_rot",
            "name": "Boll Rot",
            "type": "Complex (Fungal/Bacterial)",
            "symptoms": "Dark brown or water-soaked spots on bolls. Lint becomes discolored, sticky, and rot-like. Reduces fiber quality.",
            "solutions": {
                "organic": "Apply Trichoderma as foliar spray. Improve field drainage. Remove infected bolls.",
                "chemical": "Spray Copper Oxychloride (2.5g/L) or Mancozeb (2g/L) at boll formation stage."
            },
            "prevention": "Proper spacing for aeration. Avoid excessive moisture. Remove affected bolls. Balanced fertilization."
        },
        {
            "id": "pink_bollworm",
            "name": "Pink Bollworm",
            "type": "Pest",
            "symptoms": "Rosette flowers. Holes in bolls with webbing. Pink larvae inside bolls feeding on seeds and lint.",
            "solutions": {
                "organic": "Install pheromone traps (8-10/acre). Release Trichogramma chilonis. Spray Bacillus thuringiensis (Bt).",
                "chemical": "Apply Thiodicarb (1g/L) or Profenofos (2ml/L) at flower initiation and boll formation stages."
            },
            "prevention": "Grow Bt cotton varieties. Destroy crop residues. Avoid ratoon cropping. Synchronize sowing dates."
        },
        {
            "id": "whitefly",
            "name": "Whitefly",
            "type": "Pest",
            "symptoms": "Tiny white insects on leaf undersides. Yellowing of leaves. Sticky honeydew leading to sooty mold. Transmits leaf curl virus.",
            "solutions": {
                "organic": "Spray Neem oil (3%) or insecticidal soap. Use yellow sticky traps. Conserve natural enemies.",
                "chemical": "Apply Imidacloprid (0.5ml/L) or Thiamethoxam (0.2g/L). Rotate insecticides to avoid resistance."
            },
            "prevention": "Grow resistant varieties. Avoid water stress. Remove alternate hosts. Monitor regularly with yellow traps."
        },
        {
            "id": "cotton_wilt",
            "name": "Wilt Disease",
            "type": "Fungal",
            "symptoms": "Sudden wilting of plants. Yellowing of leaves starting from lower leaves. Browning of vascular tissue.",
            "solutions": {
                "organic": "Soil application of Trichoderma viride. Seed treatment with Pseudomonas fluorescens.",
                "chemical": "Seed treatment with Carbendazim (2g/kg). Soil drenching with Carbendazim (1g/L) at seedling stage."
            },
            "prevention": "Crop rotation with cereals. Use resistant varieties. Avoid waterlogging. Deep summer plowing."
        },
        {
            "id": "american_bollworm",
            "name": "American Bollworm",
            "type": "Pest",
            "symptoms": "Holes in leaves, squares, and bolls. Large green caterpillars feeding on plant parts. Damaged bolls with frass.",
            "solutions": {
                "organic": "Release Trichogramma pretiosum. Spray NPV (Nuclear Polyhedrosis Virus) 250 LE/ha. Hand-pick larvae.",
                "chemical": "Apply Quinalphos (2ml/L) or Emamectin benzoate (0.5g/L) at early larval stage."
            },
            "prevention": "Grow Bt cotton. Install pheromone traps. Remove and destroy infested plant parts. Intercrop with marigold."
        }
    ],
    "Maize": [
        {
            "id": "maydis_leaf_blight",
            "name": "Maydis Leaf Blight",
            "type": "Fungal",
            "symptoms": "Long, elliptical tan-colored lesions on leaves. Lesions may coalesce causing extensive blighting. Reduces photosynthesis.",
            "solutions": {
                "organic": "Spray Neem oil (2%) at disease onset. Use Trichoderma-based bio-fungicides.",
                "chemical": "Apply Mancozeb (2.5g/L) or Carbendazim (1g/L). Two sprays at 10-day intervals."
            },
            "prevention": "Use resistant hybrids. Crop rotation with non-host crops. Remove crop debris. Balanced fertilization."
        },
        {
            "id": "fall_armyworm",
            "name": "Fall Armyworm",
            "type": "Pest",
            "symptoms": "Irregular holes in leaves. Whorl feeding with characteristic sawdust-like frass. Severe defoliation in young plants.",
            "solutions": {
                "organic": "Apply Metarhizium anisopliae or Beauveria bassiana. Hand-pick egg masses and larvae. Use Neem seed kernel extract (5%).",
                "chemical": "Spray Spinetoram (0.5ml/L) or Chlorantraniliprole (0.3ml/L) targeting whorls. Apply in early morning or evening."
            },
            "prevention": "Deep plowing to expose pupae. Intercrop with pulses. Use pheromone traps. Early sowing. Remove weeds."
        },
        {
            "id": "downy_mildew_maize",
            "name": "Downy Mildew",
            "type": "Fungal",
            "symptoms": "White downy growth on lower leaf surface. Chlorotic streaks on upper surface. Stunted plants with excessive tillering.",
            "solutions": {
                "organic": "Remove and destroy infected plants. Spray copper-based fungicides or Neem oil (2%).",
                "chemical": "Seed treatment with Metalaxyl (6g/kg). Foliar spray of Metalaxyl + Mancozeb (2.5g/L)."
            },
            "prevention": "Use resistant hybrids. Treat seeds before sowing. Avoid waterlogging. Rogue out infected plants early."
        },
        {
            "id": "stem_borer_maize",
            "name": "Stem Borer",
            "type": "Pest",
            "symptoms": "Pin-hole sized entry points on stems. Tunneling inside stems causing breakage. Dead hearts in young plants.",
            "solutions": {
                "organic": "Release Trichogramma chilonis. Apply granular formulation of Beauveria bassiana in whorls.",
                "chemical": "Apply Cartap Hydrochloride (2g/L) or Fipronil (2ml/L) in whorl at 15-20 days after germination."
            },
            "prevention": "Remove and destroy stubbles. Avoid staggered sowing. Use pheromone traps. Intercrop with legumes."
        }
    ],
    "Soybean": [
        {
            "id": "rust_soybean",
            "name": "Soybean Rust",
            "type": "Fungal",
            "symptoms": "Small reddish-brown pustules on lower leaf surface. Premature defoliation. Yield loss up to 80% in severe cases.",
            "solutions": {
                "organic": "Spray Neem oil (2%) or garlic extract. Use sulfur-based fungicides.",
                "chemical": "Apply Hexaconazole (2ml/L) or Tebuconazole (1ml/L). Two sprays at 15-day intervals starting at disease appearance."
            },
            "prevention": "Early sowing. Use resistant varieties. Crop rotation. Remove volunteer soybean plants. Balanced fertilization."
        },
        {
            "id": "yellow_mosaic",
            "name": "Yellow Mosaic Virus",
            "type": "Viral",
            "symptoms": "Yellow and green mottling on leaves. Stunted growth. Reduced pod formation. Transmitted by whiteflies.",
            "solutions": {
                "organic": "Remove infected plants immediately. Control whitefly vectors with Neem oil (3%). Use reflective mulches.",
                "chemical": "No direct cure for virus. Control whiteflies with Imidacloprid (0.5ml/L) or Thiamethoxam (0.2g/L)."
            },
            "prevention": "Use virus-free seeds. Grow resistant varieties. Control whitefly population. Remove alternate hosts."
        },
        {
            "id": "pod_borer",
            "name": "Pod Borer",
            "type": "Pest",
            "symptoms": "Holes in pods. Larvae feeding on developing seeds. Webbing on pods. Reduced seed quality and yield.",
            "solutions": {
                "organic": "Release Trichogramma pretiosum. Spray NPV (250 LE/ha) or Bacillus thuringiensis. Hand-pick larvae.",
                "chemical": "Apply Quinalphos (2ml/L) or Profenofos (2ml/L) at pod formation stage. Repeat after 15 days if needed."
            },
            "prevention": "Install pheromone traps. Intercrop with marigold or coriander. Deep summer plowing. Timely sowing."
        },
        {
            "id": "bacterial_pustule",
            "name": "Bacterial Pustule",
            "type": "Bacterial",
            "symptoms": "Small raised pustules on leaves with yellow halo. Pustules turn brown and necrotic. Affects leaf photosynthesis.",
            "solutions": {
                "organic": "Spray copper-based organic bactericides. Use Pseudomonas fluorescens as foliar spray.",
                "chemical": "Spray Streptocycline (0.1g/L) + Copper Oxychloride (2g/L). Apply at disease onset."
            },
            "prevention": "Use disease-free seeds. Crop rotation. Avoid overhead irrigation. Balanced fertilization."
        }
    ],
    "Groundnut": [
        {
            "id": "tikka_disease",
            "name": "Tikka Disease (Leaf Spot)",
            "type": "Fungal",
            "symptoms": "Circular brown spots with yellow halo on leaves. Early and late leaf spot types. Premature defoliation reduces yield.",
            "solutions": {
                "organic": "Spray Neem oil (2%) or Trichoderma-based fungicides. Use copper-based organic fungicides.",
                "chemical": "Apply Mancozeb (2.5g/L) or Chlorothalonil (2g/L). Start spraying 30 days after sowing, repeat at 15-day intervals."
            },
            "prevention": "Use resistant varieties. Crop rotation with cereals. Remove crop debris. Balanced fertilization with gypsum."
        },
        {
            "id": "collar_rot",
            "name": "Collar Rot",
            "type": "Fungal",
            "symptoms": "Rotting of collar region at soil level. Yellowing and wilting of plants. Seedling mortality in severe cases.",
            "solutions": {
                "organic": "Seed treatment with Trichoderma viride. Soil application of Pseudomonas fluorescens.",
                "chemical": "Seed treatment with Thiram (3g/kg). Soil drenching with Carbendazim (1g/L) at collar region."
            },
            "prevention": "Avoid waterlogging. Proper drainage. Seed treatment before sowing. Crop rotation. Deep summer plowing."
        },
        {
            "id": "aphids_groundnut",
            "name": "Groundnut Aphids",
            "type": "Pest",
            "symptoms": "Clusters of small insects on tender shoots and leaves. Curling and yellowing of leaves. Transmit rosette virus.",
            "solutions": {
                "organic": "Spray Neem oil (1500ppm) or soap water. Introduce ladybugs and lacewings.",
                "chemical": "Apply Dimethoate (2ml/L) or Imidacloprid (0.5ml/L) when population exceeds threshold."
            },
            "prevention": "Early sowing. Use yellow sticky traps. Conserve natural enemies. Remove alternate hosts."
        }
    ],
    "Sugarcane": [
        {
            "id": "red_rot",
            "name": "Red Rot",
            "type": "Fungal",
            "symptoms": "Reddening of internal tissues with white patches. Withering of leaves. Sour smell from affected stalks.",
            "solutions": {
                "organic": "Use disease-free setts. Hot water treatment of setts at 50°C for 2 hours. Apply Trichoderma.",
                "chemical": "Sett treatment with Carbendazim (0.1%) for 30 minutes. Spray Propiconazole (0.1%) on standing crop."
            },
            "prevention": "Use resistant varieties. Crop rotation. Remove infected stubbles. Avoid ratooning in infected fields."
        },
        {
            "id": "early_shoot_borer",
            "name": "Early Shoot Borer",
            "type": "Pest",
            "symptoms": "Dead hearts in young shoots. Holes in stems with frass. Reduced tillering and stunted growth.",
            "solutions": {
                "organic": "Release egg parasitoid Trichogramma japonicum. Apply Beauveria bassiana granules in whorl.",
                "chemical": "Apply Fipronil (2ml/L) or Chlorantraniliprole (0.3ml/L) at 30 and 60 days after planting."
            },
            "prevention": "Remove trash from field. Avoid ratoon cropping in heavily infested fields. Use healthy setts."
        },
        {
            "id": "smut",
            "name": "Smut Disease",
            "type": "Fungal",
            "symptoms": "Long whip-like structure emerging from shoot tip covered with black spores. Stunted growth. No cane formation.",
            "solutions": {
                "organic": "Remove and burn infected shoots immediately. Use disease-free setts. Hot water treatment of setts.",
                "chemical": "Sett treatment with Carbendazim (0.1%) + Mancozeb (0.25%) for 30 minutes before planting."
            },
            "prevention": "Rogue out infected plants immediately. Use resistant varieties. Avoid ratoon crops. Crop rotation."
        }
    ],
    "General": [
        {
            "id": "aphids",
            "name": "Aphids",
            "type": "Pest",
            "symptoms": "Curling of leaves. Sticky honeydew on plant surface. Stunted growth. Yellowing of leaves. Transmit viral diseases.",
            "solutions": {
                "organic": "Spray strong soap water or Neem spray (1500ppm). Introduce natural predators like ladybugs and lacewings.",
                "chemical": "Apply Imidacloprid (0.5ml/L) or Dimethoate (2ml/L) when infestation exceeds economic threshold."
            },
            "prevention": "Introduce ladybugs. Avoid over-fertilizing with nitrogen. Use yellow sticky traps. Conserve natural enemies."
        },
        {
            "id": "powdery_mildew_general",
            "name": "Powdery Mildew",
            "type": "Fungal",
            "symptoms": "White powdery coating on leaves, stems, and flowers. Distorted growth. Premature leaf drop. Reduced photosynthesis.",
            "solutions": {
                "organic": "Spray milk solution (1:9 ratio) or baking soda solution (1 tablespoon/liter). Use sulfur dust.",
                "chemical": "Apply Sulfex (2g/L) or Hexaconazole (1ml/L) at first sign of disease. Repeat after 10-15 days."
            },
            "prevention": "Ensure good air circulation. Avoid overhead watering. Remove infected plant parts. Use resistant varieties."
        },
        {
            "id": "root_rot",
            "name": "Root Rot",
            "type": "Fungal",
            "symptoms": "Yellowing and wilting of plants. Brown, mushy roots. Stunted growth. Plant easily pulls out from soil.",
            "solutions": {
                "organic": "Improve drainage. Soil application of Trichoderma viride. Reduce watering frequency.",
                "chemical": "Soil drenching with Metalaxyl (1g/L) or Fosetyl-Al (2g/L). Improve drainage immediately."
            },
            "prevention": "Ensure proper drainage. Avoid overwatering. Use well-draining soil. Crop rotation. Raised bed cultivation."
        },
        {
            "id": "nitrogen_deficiency",
            "name": "Nitrogen Deficiency",
            "type": "Nutrient Deficiency",
            "symptoms": "Yellowing of older leaves starting from leaf tips. Stunted growth. Pale green color of entire plant. Reduced tillering.",
            "solutions": {
                "organic": "Apply well-decomposed FYM or compost. Use green manure crops. Apply Neem cake or vermicompost.",
                "chemical": "Apply Urea (20-30 kg/acre) as top dressing. Split application for better efficiency."
            },
            "prevention": "Regular soil testing. Balanced fertilization. Incorporate organic matter. Use legume cover crops."
        },
        {
            "id": "iron_deficiency",
            "name": "Iron Deficiency (Chlorosis)",
            "type": "Nutrient Deficiency",
            "symptoms": "Interveinal chlorosis on young leaves. Leaves turn yellow while veins remain green. Stunted growth.",
            "solutions": {
                "organic": "Apply iron chelate or ferrous sulfate to soil. Foliar spray of iron sulfate (0.5%). Add compost to improve soil.",
                "chemical": "Foliar spray of Ferrous Sulfate (0.5%) or iron chelate. Soil application of FeSO4 (10-20 kg/acre)."
            },
            "prevention": "Maintain soil pH between 6-7. Improve drainage. Add organic matter. Avoid excessive phosphorus application."
        }
    ]
};

export const getRandomDisease = (cropName) => {
    const cropDiseases = DISEASE_DATA[cropName] || DISEASE_DATA["General"];
    return cropDiseases[Math.floor(Math.random() * cropDiseases.length)];
};
