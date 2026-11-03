with open('server.ts', 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace("['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-2.0-flash-lite', 'gemini-1.5-flash']", "['gemini-3.6-flash', 'gemini-3.1-pro-preview', 'gemini-3.1-flash-lite']")
content = content.replace('model: "gemini-2.5-flash"', 'model: "gemini-3.6-flash"')

with open('server.ts', 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated models in server.ts")
