import json
import os
from deep_translator import GoogleTranslator
import time

languages = {
    'hi': 'hindi',
    'mr': 'marathi',
    'gu': 'gujarati',
    'ta': 'tamil',
    'te': 'telugu',
    'kn': 'kannada',
    'ml': 'malayalam'
}

keys_to_update = {
    "voice": {
        "errorMic": "Mic access denied",
        "errorNetwork": "Network error",
        "notSupported": "Voice features not supported in this browser",
        "errorGeneric": "Error occurred"
    }
}

for lang_code, lang_name in languages.items():
    print(f"Updating errors for {lang_name}...")
    path = f'public/locales/{lang_code}/translation.json'
    
    if os.path.exists(path):
        with open(path, 'r', encoding='utf-8') as f:
            data = json.load(f)
    else:
        continue # Should exist

    if 'voice' not in data:
        data['voice'] = {}
    
    changed = False
    for k, v in keys_to_update['voice'].items():
        if k not in data['voice']:
            try:
                trans = GoogleTranslator(source='en', target=lang_code).translate(v)
                data['voice'][k] = trans
                changed = True
                print(f"  Translated {k}: {trans}")
            except Exception as e:
                print(f"  Failed {k}: {e}")
                data['voice'][k] = v # Fallback to EN if fail, but try to avoid
                changed = True

    if changed:
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
            
print("Error keys updated.")
