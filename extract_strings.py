import sys
import os
import json
import re

# Add backend to path to import data
sys.path.append(os.path.join(os.getcwd(), 'backend'))

from data import farming_data

crops = set()
reasons = set()

def to_key(text):
    if not text:
        return ""
    return re.sub(r'[^a-z0-9]', '_', text.lower())

for state in farming_data['states']:
    if 'crops' in state:
        for season, crop_list in state['crops'].items():
            for crop in crop_list:
                crops.add(crop['name'])
                if 'why' in crop:
                    reasons.add(crop['why'])

output = {
    "crops": {},
    "reasons": {}
}

for c in crops:
    output["crops"][c.lower()] = c

for r in reasons:
    key = to_key(r)
    if key:
        output["reasons"][key] = r

with open('extracted_strings.json', 'w') as f:
    json.dump(output, f, indent=2)
