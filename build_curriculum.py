import json
from pathlib import Path
root=Path(__file__).resolve().parent
lessons=[]
for line in (root/'curriculum.txt').read_text(encoding='utf-8').splitlines():
    if not line.strip():continue
    fields=[];buf='';tick=False
    for c in line:
        if c=='`':tick=not tick
        if c=='|' and not tick:fields.append(buf);buf=''
        else:buf+=c
    fields.append(buf)
    if len(fields)!=12 or tick:raise ValueError(f'Invalid fields: {fields[:3]}')
    i,level,title,h,goal,theory,tools,*rest=fields
    qs=[]
    for q in rest[3:]:
        v=q.split('~')
        if len(v)!=7 or int(v[5]) not in range(4):raise ValueError(f'Invalid quiz: {i}')
        qs.append(dict(question=v[0],options=v[1:5],answer=int(v[5]),explanation=v[6]))
    if int(i)!=len(lessons)+1:raise ValueError('Lesson IDs must be sequential')
    lessons.append(dict(id=int(i),level=level,title=title,hours=int(h),goal=goal,theory=theory,tools=tools,steps=rest[:3],quiz=qs))
(root/'curriculum.js').write_text('const LESSONS = '+json.dumps(lessons,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
(root/'curriculum.json').write_text(json.dumps(lessons,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(f'Built {len(lessons)} lessons')
