import sys
import os
sys.path.append(os.path.join(os.getcwd(), 'backend'))
from data import farming_data

state_count = len(farming_data['states'])
district_count = sum(len(s['districts']) for s in farming_data['states'])

print(f"States: {state_count}")
print(f"Districts: {district_count}")
print("States:", [s['name'] for s in farming_data['states']])
