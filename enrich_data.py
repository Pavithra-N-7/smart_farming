import sys
import os

# Add the current directory to path so we can import from backend
sys.path.append(os.path.join(os.getcwd(), 'backend'))

try:
    from data import farming_data
    import json

    CROP_METADATA = {
        "Rice": {
            "image": "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400",
            "profit_range": "₹40,000 - ₹55,000",
            "expected_yield_range": "18 - 25 Quintals/Acre",
            "plans": {
                "organic": {
                    "planting_timeline": "June (Sowing) - July (Transplanting)",
                    "fertilizer_schedule": "Basal: 5 tons Vermicompost; Top: 200kg Neem Cake at 30 days",
                    "irrigation_frequency": "Maintain 2-3cm water level; irrigate every 4 days",
                    "pest_risks": "Stem Borer, Blast (Control with Pseudomonas or Neem Oil)",
                    "profit_range": "₹45,000 - ₹60,000 (Premium organic pricing)"
                },
                "chemical": {
                    "planting_timeline": "June (Sowing) - July (Transplanting)",
                    "fertilizer_schedule": "NPK (100:50:50) split in 3 doses: Basal, Tillering, Panicle Initiation",
                    "irrigation_frequency": "Every 3-5 days depending on soil moisture",
                    "pest_risks": "Stem Borer, Leaf Folder (Control with Cartap or Chlorantraniliprole)",
                    "profit_range": "₹35,000 - ₹45,000"
                }
            }
        },
        "Wheat": {
            "image": "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=400",
            "profit_range": "₹25,000 - ₹35,000",
            "expected_yield_range": "15 - 18 Quintals/Acre",
            "plans": {
                "organic": {
                    "planting_timeline": "November (Sowing) - March (Harvest)",
                    "fertilizer_schedule": "Well-decomposed FYM (Farm Yard Manure) 10t/ha",
                    "irrigation_frequency": "CRI stage (21 days), Tillering, Flowering, Grain filling",
                    "pest_risks": "Aphids, Rust (Control with Dashaparni Ark)",
                    "profit_range": "₹30,000 - ₹40,000"
                },
                "chemical": {
                    "planting_timeline": "November (Sowing) - March (Harvest)",
                    "fertilizer_schedule": "NPK (120:60:40). Half Nitrogen at sowing, half at first irrigation",
                    "irrigation_frequency": "5-6 irrigations at critical growth stages",
                    "pest_risks": "Rust, Termites (Control with Propiconazole or Chlorpyrifos)",
                    "profit_range": "₹22,000 - ₹30,000"
                }
            }
        },
        "Maize": {
            "image": "https://images.unsplash.com/photo-1551727041-5b347d65b633?auto=format&fit=crop&q=80&w=400",
            "profit_range": "₹20,000 - ₹30,000",
            "expected_yield_range": "10 - 15 Quintals/Acre",
            "plans": {
                "organic": {
                    "planting_timeline": "June-July (Kharif) / Oct-Nov (Rabi)",
                    "fertilizer_schedule": "Jeevamrut every 15 days + Ghanajeevamrut at sowing",
                    "irrigation_frequency": "Every 10-12 days; avoid waterlogging",
                    "pest_risks": "Fall Armyworm (Control with Metarhizium or Hand picking)",
                    "profit_range": "₹25,000 - ₹35,000"
                },
                "chemical": {
                    "planting_timeline": "June-July (Kharif) / Oct-Nov (Rabi)",
                    "fertilizer_schedule": "NPK (120:60:40). Zinc Sulphate 10kg/acre",
                    "irrigation_frequency": "Critical at Knee high, Tasseling, Silking stages",
                    "pest_risks": "Fall Armyworm, Stem Borer (Control with Spinetoram)",
                    "profit_range": "₹18,000 - ₹28,000"
                }
            }
        },
        "Sugarcane": {
            "image": "https://images.unsplash.com/photo-1594411133534-1926678224ea?auto=format&fit=crop&q=80&w=400",
            "profit_range": "₹80,000 - ₹1,20,000",
            "expected_yield_range": "35 - 45 Tonnes/Acre",
            "plans": {
                "organic": {
                    "planting_timeline": "Jan-Feb (Ex-seasonal) / Oct-Nov (Pre-seasonal)",
                    "fertilizer_schedule": "Pressmud cake 15t/ha + Panchagavya spray",
                    "irrigation_frequency": "Every 7-10 days in summer, 15-20 in winter",
                    "pest_risks": "Top Borer, Red Rot (Manage with Trichogramma or Bio-fungicides)",
                    "profit_range": "₹1,00,000 - ₹1,40,000"
                },
                "chemical": {
                    "planting_timeline": "Jan-Feb (Ex-seasonal) / Oct-Nov (Pre-seasonal)",
                    "fertilizer_schedule": "NPK (250:115:115) in split doses",
                    "irrigation_frequency": "Total 25-30 irrigations in a year",
                    "pest_risks": "Early Shoot Borer, White Fly (Manage with Fipronil)",
                    "profit_range": "₹70,000 - ₹1,10,000"
                }
            }
        },
        "Cotton": {
             "image": "https://images.unsplash.com/photo-1592321675774-3de57f3ee0dc?auto=format&fit=crop&q=80&w=400",
             "profit_range": "₹35,000 - ₹50,000",
             "expected_yield_range": "8 - 12 Quintals/Acre",
             "plans": {
                "organic": {
                    "planting_timeline": "May-June (Sowing)",
                    "fertilizer_schedule": "FYM + Bio-fertilizers (Azotobacter, PSB)",
                    "irrigation_frequency": "Critical at square formation and flowering",
                    "pest_risks": "Pink Bollworm (Manage with Pheromone traps + Neem)",
                    "profit_range": "₹45,000 - ₹65,000"
                },
                "chemical": {
                    "planting_timeline": "May-June (Sowing)",
                    "fertilizer_schedule": "NPK (100:50:50). Boron spray at flowering",
                    "irrigation_frequency": "3-5 irrigations if rain is insufficient",
                    "pest_risks": "Pink Bollworm, Aphids (Manage with Cry1Ac/Cry2Ab Bt seeds + Imidacloprid)",
                    "profit_range": "₹30,000 - ₹45,000"
                }
            }
        }
    }

    # Template for generic crops
    GENERIC_PLAN = {
        "organic": {
            "planting_timeline": "Dependent on Season start",
            "fertilizer_schedule": "Compost 5t/ha + Bio-inputs",
            "irrigation_frequency": "As per soil moisture",
            "pest_risks": "Local pests (Manage with bio-control)",
            "profit_range": "Dependent on market"
        },
        "chemical": {
            "planting_timeline": "Dependent on Season start",
            "fertilizer_schedule": "Standard NPK as per Soil Health Card",
            "irrigation_frequency": "As per soil moisture",
            "pest_risks": "Local pests (Manage with standard pesticides)",
            "profit_range": "Dependent on market"
        }
    }

    for state in farming_data['states']:
        for season in state['crops']:
            for crop in state['crops'][season]:
                name = crop['name']
                # Fill from metadata or use generic
                meta = CROP_METADATA.get(name, {
                    "image": "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=400",
                    "profit_range": "₹20,000 - ₹50,000",
                    "expected_yield_range": "TBD",
                    "plans": GENERIC_PLAN
                })
                
                # Merge ignoring existing if already present
                for key, value in meta.items():
                    if key not in crop or key == 'plans': # Always update plans to ensure structure
                        crop[key] = value

    # Write back to data.py
    with open('backend/data.py', 'w', encoding='utf-8') as f:
        f.write("farming_data = ")
        # Using json.dump with indent to keep it somewhat readable, though larger
        # We need it as a python object, so we'll just dump the dict
        # Actually, let's just use repr() or json.dumps to get a string
        f.write(json.dumps(farming_data, indent=4))
        f.write("\n")

    print("Successfully enriched data.py with smart plans!")

except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)
