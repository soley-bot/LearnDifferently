import os
BG='#efe6d8'; INK='#211f1d'; RED='#c72522'; P='#fffdf8'; L='#d6cab8'; WOOD='#ecd6b4'
out=__import__('os').path.dirname(__import__('os').path.abspath(__file__))
def svg(body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900">\n<rect width="1200" height="900" fill="{BG}"/>\n{body}\n</svg>\n'
def sun(x,y,r): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{RED}"/>'
def paper(x,y,w,h,rot=0,rx=14): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{P}" stroke="{INK}" stroke-width="7" transform="rotate({rot} {x+w/2} {y+h/2})"/>'
def scrib(x,y,n=3,col=INK,w=10):
    d=f'M{x} {y}'
    for i in range(n): d+=' c26-22 46 22 74 0'
    return f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round"/>'
def tick(x,y,s=1,col=RED,w=13): return f'<path d="M{x} {y}l{26*s} {28*s} {52*s} {-62*s}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def cross(x,y,s=56,col=RED): return f'<path d="M{x} {y}l{s} {s}M{x+s} {y}l{-s} {s}" stroke="{col}" stroke-width="13" stroke-linecap="round"/>'
def pencil(x,y,rot,body=RED): return f'''<g transform="translate({x} {y}) rotate({rot})"><rect x="-50" y="-20" width="50" height="40" rx="6" fill="{INK}"/><rect x="0" y="-20" width="300" height="40" fill="{body}" stroke="{INK}" stroke-width="5"/><path d="M300 -20L364 0L300 20Z" fill="{WOOD}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/><path d="M346 -6L364 0L346 6Z" fill="{INK}"/></g>'''
def g(rot,cx,cy,inner): return f'<g transform="rotate({rot} {cx} {cy})">{inner}</g>'
S={}
# bad score: two papers, red arrow from crossed to ticked
S['bad-score']=svg(sun(600,250,170)+
 g(-6,330,480, paper(170,250,320,420,0)+scrib(215,340,3)+scrib(215,420,2)+scrib(215,500,3)+cross(400,560,56))+
 g(5,870,480, paper(710,250,320,420,0)+scrib(755,340,3)+scrib(755,420,2)+scrib(755,500,3)+tick(900,570))+
 f'<path d="M520 700 C 580 780, 640 780, 690 710" fill="none" stroke="{RED}" stroke-width="13" stroke-linecap="round"/><path d="M660 700 L 694 704 L 690 738" fill="none" stroke="{RED}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>')
# exam nerves: heart with pulse line, worry paper
heart='<path d="M0 60 C -120 -40 -60 -150 0 -80 C 60 -150 120 -40 0 60 Z" />'
S['exam-nerves']=svg(f'<g transform="translate(360 420) scale(1.9)" fill="{RED}" stroke="{INK}" stroke-width="3.5">{heart}</g>'+
 f'<path d="M120 440H260l30-60 40 120 40-150 40 160 30-70H620" fill="none" stroke="{INK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'+
 g(5,880,470, paper(690,200,380,540,0)+''.join(scrib(740,y,4) for y in (290,360,430,500))+scrib(740,570,2))+pencil(1120,830,-150,P))
# belong: row of people, one red, sun
def person(x,y,col,s=1): return f'<g transform="translate({x} {y}) scale({s})"><circle cx="0" cy="-120" r="52" fill="{col}" stroke="{INK}" stroke-width="7"/><path d="M-90 60 C -90 -40, 90 -40, 90 60 Z" fill="{col}" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/></g>'
S['belong']=svg(sun(600,330,210)+f'<rect x="80" y="690" width="1040" height="18" rx="9" fill="{INK}"/>'+
 person(250,630,P)+person(450,620,P)+person(650,630,RED.replace(RED,'#fffdf8'))+person(850,620,P)+
 person(650,630,RED,1.0).replace(f'fill="{RED}" stroke','fill="#e9a29d" stroke')+person(1010,640,P,0.85)+person(110,640,P,0.85))
# simpler: replace middle with ink filled
S['belong']=svg(sun(620,330,210)+f'<rect x="60" y="690" width="1080" height="18" rx="9" fill="{INK}"/>'+
 person(150,640,P,0.85)+person(330,630,P)+person(520,630,P)+person(720,620,RED)+person(910,630,P)+person(1070,640,P,0.85))
# discipline: open book centre, phone in a box off to side
book=f'<g transform="translate(560 500)"><path d="M-300 -150 Q -150 -190 0 -140 L 0 200 Q -150 150 -300 190 Z" fill="{P}" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/><path d="M300 -150 Q 150 -190 0 -140 L 0 200 Q 150 150 300 190 Z" fill="{P}" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>'+''.join(f'<path d="M-250 {y} Q -140 {y-25} -40 {y+5}" fill="none" stroke="{L}" stroke-width="8" stroke-linecap="round"/><path d="M40 {y+5} Q 140 {y-25} 250 {y}" fill="none" stroke="{L}" stroke-width="8" stroke-linecap="round"/>' for y in (-80,-20,40,100))+'</g>'
S['discipline']=svg(sun(250,230,150)+book+
 f'<rect x="900" y="470" width="220" height="260" rx="16" fill="{WOOD}" stroke="{INK}" stroke-width="7"/><rect x="940" y="380" width="140" height="250" rx="22" fill="{INK}"/><rect x="956" y="400" width="108" height="190" rx="8" fill="#3b3631"/><rect x="900" y="560" width="220" height="170" rx="16" fill="{WOOD}" stroke="{INK}" stroke-width="7"/>')
# if-then: clock -> arrow -> book
clock=f'<g transform="translate(330 450)"><circle r="190" fill="{P}" stroke="{INK}" stroke-width="9"/>'+''.join(f'<line x1="0" y1="-160" x2="0" y2="-135" stroke="{INK}" stroke-width="9" stroke-linecap="round" transform="rotate({a})"/>' for a in range(0,360,30))+f'<line x1="0" y1="0" x2="0" y2="-110" stroke="{INK}" stroke-width="12" stroke-linecap="round" transform="rotate(240)"/><line x1="0" y1="0" x2="0" y2="-140" stroke="{RED}" stroke-width="10" stroke-linecap="round"/><circle r="14" fill="{INK}"/></g>'
S['if-then']=svg(sun(900,260,170)+clock+f'<path d="M560 450H700" stroke="{RED}" stroke-width="14" stroke-linecap="round"/><path d="M670 410L715 450L670 490" fill="none" stroke="{RED}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>'+
 g(4,930,520, f'<rect x="770" y="380" width="330" height="290" rx="14" fill="{INK}"/><rect x="770" y="380" width="42" height="290" rx="10" fill="#3b3631"/><rect x="860" y="470" width="180" height="24" rx="6" fill="{RED}"/><rect x="860" y="512" width="120" height="14" rx="6" fill="#5a524a"/>'))
# spacing: calendar with red dots spaced
cal=f'<g transform="translate(170 220)"><rect width="860" height="520" rx="18" fill="{P}" stroke="{INK}" stroke-width="8"/><rect width="860" height="90" rx="18" fill="{INK}"/><rect y="60" width="860" height="30" fill="{INK}"/>'
for i in range(1,7): cal+=f'<line x1="{i*860/7:.0f}" y1="90" x2="{i*860/7:.0f}" y2="520" stroke="{L}" stroke-width="5"/>'
for j in (1,2,3): cal+=f'<line x1="0" y1="{90+j*107.5:.0f}" x2="860" y2="{90+j*107.5:.0f}" stroke="{L}" stroke-width="5"/>'
for c,r in ((0,1),(2,1),(4,1),(1,2),(5,2),(3,3)): cal+=f'<circle cx="{c*860/7+61:.0f}" cy="{90+r*107.5-54:.0f}" r="32" fill="{RED}"/>'
cal+='</g>'
S['spacing']=svg(sun(1020,200,150)+cal)
# phone: phone with timer arc, bell crossed
S['phone']=svg(sun(330,300,190)+
 f'<g transform="rotate(-6 600 470)"><rect x="440" y="140" width="320" height="640" rx="44" fill="{INK}"/><rect x="466" y="200" width="268" height="520" rx="14" fill="{P}"/><circle cx="600" cy="440" r="100" fill="none" stroke="{L}" stroke-width="22"/><path d="M600 340 A100 100 0 1 1 513 490" fill="none" stroke="{RED}" stroke-width="22" stroke-linecap="round"/><rect x="560" y="160" width="80" height="14" rx="7" fill="#3b3631"/></g>'+
 f'<g transform="translate(940 560)"><path d="M-80 60 Q -80 -90 0 -100 Q 80 -90 80 60 L 100 90 H -100 Z" fill="{P}" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/><circle cy="115" r="20" fill="{INK}"/><path d="M-120 -120 L 120 150" stroke="{RED}" stroke-width="16" stroke-linecap="round"/></g>')
# restart: calendar page + circular arrow
S['restart']=svg(sun(880,280,190)+
 g(-5,420,480, f'<rect x="200" y="230" width="440" height="500" rx="16" fill="{P}" stroke="{INK}" stroke-width="8"/><rect x="200" y="230" width="440" height="100" rx="16" fill="{INK}"/><rect x="200" y="300" width="440" height="30" fill="{INK}"/>'+''.join(f'<circle cx="{270+i*100}" cy="{420+j*95}" r="18" fill="{L}"/>' for i in range(4) for j in range(3))+f'<circle cx="270" cy="610" r="30" fill="{RED}"/>')+
 f'<g transform="translate(860 580)"><path d="M -120 0 A 120 120 0 1 1 0 120" fill="none" stroke="{INK}" stroke-width="22" stroke-linecap="round"/><path d="M-170 -40 L-120 20 L-60 -30" fill="none" stroke="{INK}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/></g>')
# fifteen minutes: clock with red wedge + notebook
S['fifteen-minutes']=svg(
 f'<g transform="translate(330 400)"><circle r="200" fill="{P}" stroke="{INK}" stroke-width="9"/><path d="M0 0 L0 -180 A180 180 0 0 1 180 0 Z" fill="{RED}"/>'+''.join(f'<line x1="0" y1="-170" x2="0" y2="-148" stroke="{INK}" stroke-width="8" stroke-linecap="round" transform="rotate({a})"/>' for a in range(0,360,30))+f'<line x1="0" y1="0" x2="0" y2="-130" stroke="{INK}" stroke-width="12" stroke-linecap="round" transform="rotate(90)"/><circle r="14" fill="{INK}"/></g>'+
 g(4,840,520, paper(640,260,400,520,0)+f'<path d="M640 330H1040" stroke="{RED}" stroke-width="6"/>'+scrib(690,410,4)+scrib(690,480,3)+scrib(690,590,4)+scrib(690,660,2))+pencil(1150,860,-150,RED))
# progress: tracker grid with ticks + rising bars
pg=f'<g transform="rotate(-4 420 480)"><rect x="160" y="200" width="520" height="560" rx="14" fill="{P}" stroke="{INK}" stroke-width="7"/>'
for i in range(7):
    y=270+i*70; pg+=f'<line x1="200" y1="{y+35}" x2="640" y2="{y+35}" stroke="{L}" stroke-width="5"/><rect x="200" y="{y-18}" width="36" height="36" rx="6" fill="none" stroke="{INK}" stroke-width="5"/>'
    if i in (0,1,2,4,5): pg+=tick(204,y-6,0.55,RED,9)
    pg+=scrib(270,y,2 if i%2 else 3,L,8)
pg+='</g>'
S['progress']=svg(sun(920,250,170)+pg+''.join(f'<rect x="{780+i*90}" y="{760-h}" width="60" height="{h}" rx="8" fill="{RED if i==3 else INK}"/>' for i,h in enumerate((120,190,260,340)))+f'<rect x="760" y="760" width="380" height="12" rx="6" fill="{INK}"/>')
# feedback: two speech bubbles
S['feedback']=svg(sun(960,240,160)+
 f'<path d="M140 200 H620 Q660 200 660 240 V500 Q660 540 620 540 H300 L220 620 L230 540 H140 Q100 540 100 500 V240 Q100 200 140 200 Z" fill="{P}" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/>'+scrib(160,300,5)+scrib(160,380,4)+scrib(160,460,3)+
 f'<path d="M600 520 H1040 Q1080 520 1080 560 V740 Q1080 780 1040 780 H980 L990 850 L900 780 H600 Q560 780 560 740 V560 Q560 520 600 520 Z" fill="{P}" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/>'+
 f'<path d="M640 650 H940" stroke="{RED}" stroke-width="16" stroke-linecap="round"/><path d="M900 605 L950 650 L900 695" fill="none" stroke="{RED}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>')
# reflect: tangled loop vs straight red path to tick
S['reflect']=svg(
 f'<path d="M150 520 C 200 300, 420 300, 380 480 S 180 640, 260 420 S 520 360, 440 560 S 220 600, 300 380 S 500 300, 520 470" fill="none" stroke="{INK}" stroke-width="12" stroke-linecap="round"/>'+
 f'<path d="M620 650 C 720 650, 760 420, 900 420" fill="none" stroke="{RED}" stroke-width="14" stroke-linecap="round" stroke-dasharray="1 30"/>'+sun(960,400,130)+tick(905,395,1.3,P,16))
os.makedirs(out,exist_ok=True)
for k,v in S.items(): open(f'{out}/{k}.svg','w').write(v)
print(len(S))
