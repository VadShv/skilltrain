import json, os, glob, copy

templates = {}
for f in glob.glob('data/reference/session-screen-scenario-*.json'):
    scenario_id = f.replace('data/reference/session-screen-scenario-', '').replace('.json', '')
    with open(f) as fh:
        templates[scenario_id] = json.load(fh)
    data = templates[scenario_id]
    if data.get('interlocutor', {}).get('avatar_url', '').startswith('https://chunk-storage'):
        data['interlocutor']['avatar_url'] = '/data/files/loop-avatars/01a18ca0-7446-71b7-ba3a-33cf449af131/v1/poster.jpg'
    print(f"Template: {scenario_id} -> {data.get('title', 'N/A')} ({data.get('interlocutor', {}).get('name', 'N/A')})")

# Build game-to-scenario mapping from all reference data
game_to_scenario = {}
for fname in ['api__games__my.json', 'api__games__staff.json', 'games__my.json']:
    path = f'data/reference/{fname}'
    if not os.path.exists(path):
        continue
    with open(path) as f:
        data = json.load(f)
    for g in data.get('data', []):
        if isinstance(g, dict) and g.get('id'):
            sid = g.get('scenarioId') or g.get('scenario', {}).get('id')
            if sid:
                game_to_scenario[g['id']] = sid

print(f"\nGame-to-scenario mapping: {len(game_to_scenario)} games")
for gid, sid in sorted(game_to_scenario.items()):
    template = templates.get(sid)
    title = template.get('title', 'N/A') if template else 'NO TEMPLATE'
    print(f"  {gid} -> scenario {sid} -> {title}")

# Create correct session-screen reference file for each game
for gid, sid in game_to_scenario.items():
    template = templates.get(sid)
    if not template:
        print(f"  WARNING: No template for game {gid} (scenario {sid})")
        continue
    
    screen = copy.deepcopy(template)
    fname = f'data/reference/voice-agent__session-screen__{gid}.json'
    with open(fname, 'w') as f:
        json.dump(screen, f, ensure_ascii=False)
    
    # Also create ai-profile-settings
    ai = {
        'success': True,
        'settings': {
            'name': screen.get('interlocutor', {}).get('name', 'AI'),
            'avatar_url': screen.get('interlocutor', {}).get('avatar_url', ''),
            'voice': 'cedar'
        }
    }
    ai_fname = f'data/reference/voice-agent__ai-profile-settings__{gid}.json'
    with open(ai_fname, 'w') as f:
        json.dump(ai, f, ensure_ascii=False)

print("\nDone! All session-screen files updated with correct scenario data.")
