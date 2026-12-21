import os, re, math
from collections import Counter
from flask import Flask, render_template, request, jsonify
from pypdf import PdfReader
app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 4 * 1024 * 1024
STOP=set('a an the is are was were of in on to for and or what how why when where who does do did can could please tell me about this document'.split())
def tokens(s): return [w for w in re.findall(r'\b\w+\b',s.lower()) if w not in STOP]
@app.get('/')
def home(): return render_template('index.html')
@app.errorhandler(413)
def too_large(e): return jsonify(error='PDF must be under 4 MB.'),413
@app.post('/ask')
def ask():
    f=request.files.get('pdf'); q=request.form.get('question','').strip()
    if not f or not q or len(q)>1000: return jsonify(error='Select a PDF and enter a question of up to 1000 characters.'),400
    try:
        reader=PdfReader(f.stream)
        if reader.is_encrypted or len(reader.pages)>150: return jsonify(error='Use an unlocked PDF of at most 150 pages.'),400
        chunks=[]
        for i,p in enumerate(reader.pages,1):
            words=(p.extract_text() or '').split()
            for j in range(0,len(words),100):
                chunk=' '.join(words[j:j+130]); chunks.append((i,chunk,Counter(tokens(chunk))))
    except Exception: return jsonify(error='Unable to read this PDF.'),400
    if not chunks: return jsonify(error='No extractable text found. Scanned PDFs require OCR.'),400
    query=Counter(tokens(q)); df=Counter(w for _,_,c in chunks for w in c)
    def score(c):
        return sum(min(n,c[w])*math.log(1+len(chunks)/(1+df[w])) for w,n in query.items() if w in c)/math.sqrt(max(1,sum(c.values())))
    ranked=sorted(chunks,key=lambda x:score(x[2]),reverse=True)
    sources=[{'page':p,'text':t} for p,t,c in ranked[:3] if score(c)>0]
    if not sources: return jsonify(answer='No matching passage found. Try more specific words.',sources=[])
    return jsonify(answer='These are the most relevant passages found in your PDF. Review them to answer your question.',sources=sources)
if __name__=='__main__': app.run()
