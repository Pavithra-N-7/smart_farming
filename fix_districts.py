import sys
import os
import json

# Add the current directory to path so we can import from backend
sys.path.append(os.path.join(os.getcwd(), 'backend'))

try:
    from data import farming_data
    
    # Approximate coordinates for districts (using state capitals or major cities as fallback)
    # This is a mapping of district names to coordinates
    DISTRICT_COORDS = {
        # Maharashtra
        "Akola": {"lat": 20.7002, "long": 77.0082},
        "Amravati": {"lat": 20.9374, "long": 77.7796},
        "Beed": {"lat": 18.9894, "long": 75.7573},
        "Bhandara": {"lat": 21.1704, "long": 79.6522},
        "Buldhana": {"lat": 20.5311, "long": 76.1847},
        "Chandrapur": {"lat": 19.9615, "long": 79.2961},
        "Gadchiroli": {"lat": 20.1809, "long": 80.0084},
        "Gondia": {"lat": 21.4561, "long": 80.1914},
        "Hingoli": {"lat": 19.7156, "long": 77.1483},
        "Jalgaon": {"lat": 21.0077, "long": 75.5626},
        "Jalna": {"lat": 19.8347, "long": 75.8800},
        "Latur": {"lat": 18.4088, "long": 76.5604},
        "Mumbai City": {"lat": 18.9388, "long": 72.8354},
        "Mumbai Suburban": {"lat": 19.0760, "long": 72.8777},
        "Nanded": {"lat": 19.1383, "long": 77.3210},
        "Nandurbar": {"lat": 21.3667, "long": 74.2333},
        "Osmanabad": {"lat": 18.1760, "long": 76.0400},
        "Palghar": {"lat": 19.6967, "long": 72.7653},
        "Parbhani": {"lat": 19.2608, "long": 76.7611},
        "Raigad": {"lat": 18.5204, "long": 73.0200},
        "Ratnagiri": {"lat": 16.9944, "long": 73.3000},
        "Sangli": {"lat": 16.8524, "long": 74.5815},
        "Sindhudurg": {"lat": 16.0000, "long": 73.6667},
        "Wardha": {"lat": 20.7453, "long": 78.5972},
        "Washim": {"lat": 20.1097, "long": 77.1350},
        "Yavatmal": {"lat": 20.3897, "long": 78.1307},
        
        # Punjab
        "Barnala": {"lat": 30.3782, "long": 75.5462},
        "Faridkot": {"lat": 30.6704, "long": 74.7559},
        "Fatehgarh Sahib": {"lat": 30.6446, "long": 76.3948},
        "Fazilka": {"lat": 30.4028, "long": 74.0281},
        "Ferozepur": {"lat": 30.9180, "long": 74.6132},
        "Kapurthala": {"lat": 31.3800, "long": 75.3800},
        "Mansa": {"lat": 29.9988, "long": 75.3936},
        "Moga": {"lat": 30.8158, "long": 75.1705},
        "Muktsar": {"lat": 30.4762, "long": 74.5161},
        "Nawanshahr (Shahid Bhagat Singh Nagar)": {"lat": 31.1245, "long": 76.1161},
        "Pathankot": {"lat": 32.2746, "long": 75.6521},
        "Rupnagar": {"lat": 30.9645, "long": 76.5270},
        "Sahibzada Ajit Singh Nagar (Mohali)": {"lat": 30.7046, "long": 76.7179},
        "Tarn Taran": {"lat": 31.4519, "long": 74.9278},
        
        # Gujarat
        "Amreli": {"lat": 21.5986, "long": 71.2164},
        "Anand": {"lat": 22.5645, "long": 72.9289},
        "Aravalli": {"lat": 23.2156, "long": 73.0322},
        "Banaskantha (Palanpur)": {"lat": 24.1719, "long": 72.4319},
        "Bharuch": {"lat": 21.7051, "long": 72.9959},
        "Botad": {"lat": 22.1693, "long": 71.6667},
        "Chhota Udepur": {"lat": 22.3039, "long": 74.0158},
        "Dahod": {"lat": 22.8395, "long": 74.2553},
        "Dangs (Ahwa)": {"lat": 20.7519, "long": 73.6894},
        "Devbhoomi Dwarka": {"lat": 22.2394, "long": 68.9678},
        "Gandhinagar": {"lat": 23.2156, "long": 72.6369},
        "Gir Somnath": {"lat": 20.8974, "long": 70.4017},
        "Kachchh": {"lat": 23.7337, "long": 69.8597},
        "Kheda (Nadiad)": {"lat": 22.6908, "long": 72.8561},
        "Mahisagar": {"lat": 23.1103, "long": 73.4728},
        "Morbi": {"lat": 22.8173, "long": 70.8372},
        "Narmada (Rajpipla)": {"lat": 21.8667, "long": 73.5000},
        "Navsari": {"lat": 20.9500, "long": 72.9333},
        "Panchmahal (Godhra)": {"lat": 22.7756, "long": 73.6147},
        "Patan": {"lat": 23.8333, "long": 72.1167},
        "Porbandar": {"lat": 21.6417, "long": 69.6293},
        "Sabarkantha (Himmatnagar)": {"lat": 23.5978, "long": 72.9697},
        "Surendranagar": {"lat": 22.7039, "long": 71.6369},
        "Tapi (Vyara)": {"lat": 21.1108, "long": 73.3939},
        "Valsad": {"lat": 20.6333, "long": 72.9333},
    }
    
    # Convert string districts to object format
    for state in farming_data['states']:
        districts = state['districts']
        converted_districts = []
        
        for district in districts:
            if isinstance(district, str):
                # It's a string, convert to object
                coords = DISTRICT_COORDS.get(district, {"lat": 0.0, "long": 0.0})
                converted_districts.append({
                    "name": district,
                    "lat": coords["lat"],
                    "long": coords["long"]
                })
            else:
                # Already an object, keep as is
                converted_districts.append(district)
        
        state['districts'] = converted_districts
    
    # Write back to data.py
    with open('backend/data.py', 'w', encoding='utf-8') as f:
        f.write("farming_data = ")
        f.write(json.dumps(farming_data, indent=4, ensure_ascii=False))
        f.write("\n")
    
    print("Successfully converted all string districts to object format!")
    print(f"Processed {len(farming_data['states'])} states")

except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
    sys.exit(1)
