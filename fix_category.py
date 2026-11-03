import re
with open('/app/applet/components/BookSummariesScreen.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

target = """  const books = customFacts.filter(f => 
    f.category === 'Book Summaries' || 
    f.category === 'বইয়ের সারসংক্ষেপ' ||
    f.category.toLowerCase().includes('book') ||
    f.category.includes('বই')
  );"""

new_code = """  const books = customFacts.filter(f => {
    if (!f.category || typeof f.category !== 'string') return false;
    const cat = f.category.toLowerCase();
    return cat === 'book summaries' || 
           cat === 'বইয়ের সারসংক্ষেপ' ||
           cat.includes('book') ||
           cat.includes('বই');
  });"""

content = content.replace(target, new_code)
with open('/app/applet/components/BookSummariesScreen.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

with open('/app/applet/components/PersonalitiesScreen.tsx', 'r', encoding='utf-8') as f:
    content2 = f.read()

target2 = """  const personalities = customFacts.filter(f => 
    f.category === 'Great Personalities' || 
    f.category === 'মহৎ ব্যক্তিত্ব' ||
    f.category.toLowerCase().includes('personal') ||
    f.category.includes('ব্যক্তিত্ব')
  );"""

new_code2 = """  const personalities = customFacts.filter(f => {
    if (!f.category || typeof f.category !== 'string') return false;
    const cat = f.category.toLowerCase();
    return cat === 'great personalities' || 
           cat === 'মহৎ ব্যক্তিত্ব' ||
           cat.includes('personal') ||
           cat.includes('ব্যক্তিত্ব');
  });"""
content2 = content2.replace(target2, new_code2)
with open('/app/applet/components/PersonalitiesScreen.tsx', 'w', encoding='utf-8') as f:
    f.write(content2)

