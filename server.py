"""Python 3.9+ quiz server. Only explicitly listed routes are public."""
import argparse
import json
import secrets
import threading
import time
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "private" / "questions.json").read_text(encoding="utf8"))
CLIENT = (ROOT / "sketch.js").read_bytes()
PAGE = """<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Python 闖關練習</title>
<script defer src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
<script defer src="/sketch.js"></script></head><body>
<noscript>請開啟 JavaScript 來進行遊戲。</noscript></body></html>""".encode()
LOCK = threading.Lock()
GAMES = {}
RNG = secrets.SystemRandom()

def integer(data, name, low, high):
    value = data.get(name)
    if type(value) is not int or not low <= value <= high:
        raise ValueError
    return value

def advance(g, now):
    g['pos'] += 1
    topic, index = g['deck'][g['pos']-1]
    lv, code, opts, key, why, out, blank = DATA['banks'][g['bank']][topic][1][index]
    choices = opts.copy()
    RNG.shuffle(choices)
    question = dict(topic=topic, lv=lv, code=code, choices=choices, blank=blank)
    if blank:
        question['out'] = out
    steps = '' if g['bank'] else DATA['basicSteps'][topic][index]
    g.update(question=question, solution=dict(key=choices.index(opts[key]), why=why,
             out=out, steps=steps), result=None, deadline=now+(0,30,50,80)[lv])

def play(action, data):
    now = time.monotonic()
    for token in [k for k,v in GAMES.items() if v['expires'] <= now]:
        del GAMES[token]
    if action == 'start':
        if len(GAMES) >= 2000:
            raise ValueError
        bank = integer(data,'bank',0,1)
        mode = integer(data,'mode',-1,9)
        count = integer(data,'count',1,200)
        topics = DATA['banks'][bank]
        deck = [(i,j) for i,(_,rows) in enumerate(topics) if mode in (-1,i)
                for j in range(len(rows))]
        RNG.shuffle(deck)
        if mode == -1:
            deck = deck[:count]
        else:
            deck.sort(key=lambda pair: topics[pair[0]][1][pair[1]][0])
        token = secrets.token_urlsafe(32)
        g = dict(bank=bank, deck=deck, hp=3, score=0, pos=0)
        GAMES[token] = g
        advance(g,now)
    else:
        token = data.get('token')
        if not isinstance(token,str) or token not in GAMES:
            raise ValueError
        g = GAMES[token]
        pos = integer(data,'pos',1,200)
        if action == 'next':
            if pos == g['pos'] and g['result'] and g['hp'] and pos < len(g['deck']):
                advance(g,now)
            elif pos != g['pos']-1 or g['result'] is not None:
                raise ValueError
        elif pos != g['pos']:
            raise ValueError
        elif action == 'quit':
            del GAMES[token]
            return {}
        elif action == 'answer':
            pick = integer(data,'pick',-1,3)
            if g['result'] is not None:
                return g['result']
            if now >= g['deadline']:
                pick = -1
            if pick == g['solution']['key']:
                g['score'] += 10
            else:
                g['hp'] -= 1
            g['result'] = dict(pick=pick,hp=g['hp'],score=g['score'],solution=g['solution'])
            g['expires'] = now+(120 if not g['hp'] or pos==len(g['deck']) else 1800)
            return g['result']
        else:
            raise ValueError
    g['expires'] = now+1800
    return dict(token=token,pos=g['pos'],total=len(g['deck']),hp=g['hp'],score=g['score'],
                remaining=max(0,int((g['deadline']-now)*1000)),question=g['question'])

class Handler(BaseHTTPRequestHandler):
    timeout = 15
    def send_body(self, status, body, mime='application/json'):
        self.send_response(status)
        self.send_header('Content-Type',mime+'; charset=utf-8')
        self.send_header('Content-Length',str(len(body)))
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Referrer-Policy','no-referrer')
        self.send_header('Content-Security-Policy',"default-src 'self'; script-src 'self' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == '/':
            self.send_body(200,PAGE,'text/html')
        elif self.path == '/sketch.js':
            self.send_body(200,CLIENT,'text/javascript')
        else:
            self.send_body(404,b'{}')

    def do_POST(self):
        if self.path not in ('/api/start','/api/answer','/api/next','/api/quit'):
            return self.send_body(404,b'{}')
        try:
            size = int(self.headers.get('Content-Length','0'))
            if not 0 < size <= 1024 or self.headers.get_content_type() != 'application/json':
                raise ValueError
            if self.headers.get('Sec-Fetch-Site') in ('cross-site','same-site'):
                raise ValueError
            data = json.loads(self.rfile.read(size))
            if not isinstance(data,dict):
                raise ValueError
            with LOCK:
                response = play(self.path[5:],data)
        except (ValueError,RecursionError):
            return self.send_body(400,b'{}')
        self.send_body(200,json.dumps(response,ensure_ascii=False).encode())

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--host',default='127.0.0.1')
    parser.add_argument('--port',type=int,default=8080)
    parser.add_argument('--open',action='store_true')
    args = parser.parse_args()
    with ThreadingHTTPServer((args.host,args.port),Handler) as http:
        url = 'http://127.0.0.1:'+str(http.server_port)+'/'
        print(url,flush=True)
        if args.open:
            webbrowser.open(url)
        try:
            http.serve_forever()
        except KeyboardInterrupt:
            pass
