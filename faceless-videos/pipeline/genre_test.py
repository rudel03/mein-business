"""Blind-Test: Welches Genre fühlen Testzuschauer? Aufruf: python3 pipeline/genre_test.py kontaktbogen.jpg ton.mp3 [...]
Bild = Kontaktbogen des Films, Ton = die ersten 20 s als mp3. Je Datei 2 Gemini-Antworten, 100 Punkte auf Genres verteilt.
Regel (Inhaber, 31.12.2026): Das gefühlte Genre muss zum Thema passen. True Crime/Horror über 10 Punkte bei einem Technik-Thema = neu machen."""
import base64,json,re,sys,time,urllib.request
from concurrent.futures import ThreadPoolExecutor
G='True Crime / Krimi, Horror, Geschichts-Doku, Technik im Alltag / Wissenssendung, Komödie, Werbung, Kindersendung, Nachrichten'
def frage(f,m):
    b=base64.b64encode(open(f,'rb').read()).decode(); ton=f.endswith('mp3')
    t=('Du hörst den Anfang' if ton else 'Du siehst Standbilder')+f' eines deutschen YouTube-Videos, ohne Titel. An welches Genre denkst du nach dem ersten Gefühl, nur nach '+('Stimme und Ton, nicht nach dem Textinhalt' if ton else 'Licht, Farben und Stimmung, nicht nach dem Thema')+f'? Verteile 100 Punkte auf: {G}. Antworte NUR JSON: {{"punkte":{{"True Crime / Krimi":0}},"stimmung":"3 Wörter","ausloeser":"was genau erzeugt das Gefühl, max 15 Wörter"}}'
    c={"type":"input_audio","input_audio":{"data":b,"format":"mp3"}} if ton else {"type":"image_url","image_url":{"url":"data:image/jpeg;base64,"+b}}
    r=lambda:urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',json.dumps({"model":m,"messages":[{"role":"user","content":[{"type":"text","text":t},c]}]}).encode(),{'Content-Type':'application/json','Authorization':'Bearer proxy'})
    for v in range(4):
        try:
            d=json.loads(re.search(r'\{.*\}',json.load(urllib.request.urlopen(r(),timeout=45))['choices'][0]['message']['content'],re.S).group(0))
            p=sorted(((k,x) for k,x in d['punkte'].items() if x),key=lambda x:-x[1])[:3]; return f.split('/')[-1],m[7:16],p,d['stimmung'],d['ausloeser']
        except Exception as e: time.sleep(5+5*v)
    return f,m,'keine Antwort',str(e) if 'e' in dir() else ''
J=[(f,m) for f in sys.argv[1:] for m in ('gemini-3.5-flash-lite','gemini-3-flash-preview')]
with ThreadPoolExecutor(3) as ex:
    for x in ex.map(lambda j:frage(*j),J): print(*x,sep=' | ')
