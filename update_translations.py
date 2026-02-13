import json
import os
import sys

# Load extracted strings
with open('extracted_strings.json', 'r') as f:
    data = json.load(f)

languages = ['en', 'hi', 'mr', 'gu', 'ta', 'te', 'kn', 'ml']

for lang in languages:
    path = f'public/locales/{lang}/translation.json'
    if os.path.exists(path):
        with open(path, 'r', encoding='utf-8') as f:
            current = json.load(f)
    else:
        current = {}
    
    # Merge crops
    if 'crops' not in current:
        current['crops'] = {}
    for key, value in data['crops'].items():
        if key not in current['crops']:
            current['crops'][key] = value 
            
    # Merge reasons
    if 'reasons' not in current:
        current['reasons'] = {}
    for key, value in data['reasons'].items():
         if key not in current['reasons']:
            current['reasons'][key] = value

    with open(path, 'w', encoding='utf-8') as f:
        json.dump(current, f, indent=2, ensure_ascii=False)
