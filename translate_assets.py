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

# Add weather keys to English first
en_path = 'public/locales/en/translation.json'
with open(en_path, 'r', encoding='utf-8') as f:
    en_data = json.load(f)

if 'weather' not in en_data:
    en_data['weather'] = {
        "rainy": "⚠️ Heavy rain detected. Delay sowing/harvesting.",
        "clear": "✅ Weather is clear for field operations."
    }
    with open(en_path, 'w', encoding='utf-8') as f:
        json.dump(en_data, f, indent=2)

def translate_recursive(data, target_lang):
    if isinstance(data, dict):
        return {k: translate_recursive(v, target_lang) for k, v in data.items()}
    elif isinstance(data, str):
        # Helper to skip if it looks like a key or is very short/symbolic? No, translate everything.
        # But we want to avoid re-translating if it's already translated? 
        # For now, we assume if it matches English exactly (or we are in bulk mode), we translate.
        # But since valid translations might differ, we just translate.
        # To save time/quota, maybe only translate if we know it's English?
        # Actually proper way: Translate EN value to Target.
        try:
            # Simple check: skip empty, numeric, or keys that shouldn't be translated?
            if not data.strip(): return data
            # Retry logic
            for attempt in range(3):
                try:
                    return GoogleTranslator(source='auto', target=target_lang).translate(data)
                except Exception as e:
                    time.sleep(1)
            return data
        except:
            return data
    return data

# Iterate languages
for lang_code, lang_name in languages.items():
    print(f"Processing {lang_name} ({lang_code})...")
    path = f'public/locales/{lang_code}/translation.json'
    
    if os.path.exists(path):
        with open(path, 'r', encoding='utf-8') as f:
            target_data = json.load(f)
    else:
        target_data = {}

    # We want to ensure all keys in EN are in Target and translated.
    # We walk through EN structure.
    
    # Optimization: Function to walk EN and update Target only if missing or same as EN (heuristic for "untranslated")
    # But wait, my extracted crop data in `hi/translation.json` IS English.
    # So checking if value == en_value is a good heuristic.
    
    def update_dict(en_d, target_d, lang_code):
        updated = False
        for k, v in en_d.items():
            if isinstance(v, dict):
                if k not in target_d:
                    target_d[k] = {}
                if update_dict(v, target_d[k], lang_code):
                    updated = True
            elif isinstance(v, str):
                # If key missing OR value is identical to English (and length > 1 to avoid "A"=="A"), translate
                if k not in target_d or (target_d[k] == v and len(v) > 1) or k == 'weather': # Force translate weather keys added
                     # Special skip for short codes if any?
                     print(f"Translating {k} to {lang_code}...")
                     trans = GoogleTranslator(source='en', target=lang_code).translate(v)
                     target_d[k] = trans
                     updated = True
        return updated

    if update_dict(en_data, target_data, lang_code):
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(target_data, f, indent=2, ensure_ascii=False)
    
    print(f"Completed {lang_code}")
