from flask import Flask, request, jsonify
from flask_cors import CORS
from data import farming_data
from datetime import datetime

app = Flask(__name__)
CORS(app)

def get_season():
    month = datetime.now().month
    if 6 <= month <= 10:
        return "Kharif"
    elif month >= 11 or month <= 3:
        return "Rabi"
    else:
        return "Zaid"

@app.route('/api/states', methods=['GET'])
def get_states():
    states = [state['name'] for state in farming_data['states']]
    return jsonify(states)

@app.route('/api/districts/<state_name>', methods=['GET'])
def get_districts(state_name):
    if not state_name:
        return jsonify([]), 400
    state = next((s for s in farming_data['states'] if s['name'].lower() == state_name.lower()), None)
    if state:
        return jsonify(state['districts'])
    return jsonify([]), 404

@app.route('/api/voice-context', methods=['GET'])
def get_voice_context():
    # Returns only names and districts for lightweight parsing
    context = {
        "states": [
            {
                "name": state["name"],
                "local_names": state.get("local_names", {}),
                "districts": [
                    {
                        "name": d["name"],
                        "local_names": d.get("local_names", {})
                    } if isinstance(d, dict) else d 
                    for d in state["districts"]
                ]
            }
            for state in farming_data["states"]
        ]
    }
    return jsonify(context)

@app.route('/api/recommend', methods=['POST'])
def recommend():
    data = request.json
    state_name = data.get('state')
    if not state_name:
        return jsonify({"crops": [], "message": "State name is required"}), 400
        
    district_name = data.get('district')
    season = data.get('season') or get_season()
    soil_type = data.get('soilType', '').lower()
    
    try:
        budget = float(data.get('budget') or 0)
    except (ValueError, TypeError):
        budget = 0
        
    try:
        land_size = float(data.get('landSize') or 1)
    except (ValueError, TypeError):
        land_size = 1
        
    water_source = data.get('waterSource', '').lower()
    
    state = next((s for s in farming_data['states'] if s['name'].lower() == state_name.lower()), None)
    if not state:
        return jsonify({"crops": [], "message": "State not found"}), 404
    
    state_crops = state.get('crops', {})
    seasonal_crops = state_crops.get(season, [])
    
    farming_type = data.get('farmingType', 'chemical').lower()
    
    # Advanced Scored Ranking logic
    scored_crops = []
    for crop in seasonal_crops:
        score = 0
        
        # 1. Soil Match (Weight 5)
        if not soil_type or soil_type in [s.lower() for s in crop.get('soil', [])]:
            score += 5
            
        # 2. Water Match (Weight 5)
        crop_water = crop.get('water', '').lower()
        if water_source == 'rainfed':
            if crop_water == 'low': score += 5
            elif crop_water == 'medium': score += 3
            else: score -= 2 # High water crop in rainfed area
        else:
            score += 5 # Irrigation/Canal supports most crops
            
        # 3. Budget Match (Weight 5)
        cost_per_acre = crop.get('cost_per_acre', 0)
        total_cost = cost_per_acre * land_size
        if budget == 0 or total_cost <= budget:
            score += 5
        elif total_cost <= budget * 1.5: 
            score += 2 # Slightly over budget is okay but ranked lower

        # Bonus: If the crop has detailed plans, rank it higher for demo purposes
        if 'plans' in crop:
            score += 1

        scored_crops.append((score, crop))

    # Sort by score descending
    scored_crops.sort(key=lambda x: x[0], reverse=True)
    recommended = [item[1] for item in scored_crops[:3]]

    # Fallback to any crops if still empty
    if not recommended:
        recommended = seasonal_crops[:2]

    return jsonify({
        "crops": recommended,
        "season": season,
        "message": f"Recommendations for {district_name}, {state_name} during {season}."
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
