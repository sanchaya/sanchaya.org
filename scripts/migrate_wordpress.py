#!/usr/bin/env python3
"""Extract only public WordPress content. Never copies the dump or private tables."""
from __future__ import annotations
import csv, html, json, re, sys
from pathlib import Path
from urllib.parse import unquote, urlparse
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parents[1]

def sql_unescape(value: str) -> str:
    return (value.replace("\\'", "'").replace('\\"', '"').replace('\\r', '\r')
            .replace('\\n', '\n').replace('\\t', '\t').replace('\\\\', '\\'))

def tuples(block: str):
    row=[]; token=[]; quoted=False; escape=False; depth=0; is_string=False
    for ch in block:
        if quoted:
            if escape: token.append('\\'+ch); escape=False
            elif ch=='\\': escape=True
            elif ch=="'": quoted=False
            else: token.append(ch)
        elif ch=="'": quoted=True; is_string=True
        elif ch=='(':
            if depth==0: row=[]; token=[]; is_string=False
            depth+=1
        elif ch==')' and depth:
            if depth==1:
                raw=''.join(token).strip(); row.append(sql_unescape(raw) if is_string else raw)
                yield row; row=[]; token=[]; is_string=False
            depth-=1
        elif ch==',' and depth==1:
            raw=''.join(token).strip(); row.append(sql_unescape(raw) if is_string else raw)
            token=[]; is_string=False
        elif depth: token.append(ch)

def insert_blocks(text: str, table: str):
    # Scan SQL delimiters only outside quoted strings, including multiple extended inserts.
    pattern = re.compile(r"INSERT\s+INTO\s+`" + re.escape(table) + r"`\s+VALUES\s*", re.I)
    for match in pattern.finditer(text):
        quoted = escaped = False
        for pos in range(match.end(), len(text)):
            ch = text[pos]
            if escaped: escaped = False
            elif quoted and ch == '\\': escaped = True
            elif ch == "'": quoted = not quoted
            elif ch == ';' and not quoted:
                yield text[match.end():pos]
                break

def rows(text, table):
    for block in insert_blocks(text, table):
        yield from tuples(block)

class PublicHTML(HTMLParser):
    allowed = set("p div span br hr h1 h2 h3 h4 h5 h6 ul ol li dl dt dd blockquote pre code a img figure figcaption table thead tbody tfoot tr th td strong b em i u s sup sub".split())
    blocked = {"script", "style", "iframe", "object", "embed", "form", "svg", "math", "template"}
    void = {"br", "hr", "img"}
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []
        self.suppressed = []
    def handle_starttag(self, tag, attrs):
        if self.suppressed:
            if tag in self.blocked: self.suppressed.append(tag)
            return
        if tag in self.blocked:
            self.suppressed.append(tag)
            return
        if tag not in self.allowed: return
        safe = []
        for key, value in attrs:
            if value is None: continue
            if key in {"href","src"}:
                parsed = urlparse(value.strip())
                if parsed.scheme not in {"", "https","http","mailto"}: continue
                if key == "src" and parsed.scheme == "mailto": continue
            elif key not in {"alt","title","width","height","colspan","rowspan","lang","id"}: continue
            safe.append(f' {key}="{html.escape(value,quote=True)}"')
        self.parts.append("<"+tag+"".join(safe)+">")
    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in self.void: self.handle_endtag(tag)
    def handle_endtag(self, tag):
        if self.suppressed:
            if self.suppressed[-1] == tag: self.suppressed.pop()
            return
        if tag in self.allowed and tag not in self.void: self.parts.append("</"+tag+">")
    def handle_data(self,data):
        if not self.suppressed: self.parts.append(html.escape(data))

def clean_content(raw: str) -> str:
    raw=re.sub(r'\[/?et_pb[^\]]*\]', '', raw)
    parser = PublicHTML()
    parser.feed(raw)
    parser.close()
    return ''.join(parser.parts).strip()

def excerpt(content: str, supplied: str) -> str:
    source=supplied or re.sub(r'<[^>]+>', ' ', content)
    source=html.unescape(re.sub(r'\s+', ' ', source)).strip()
    return source[:220] + ('…' if len(source)>220 else '')

def main(path: str):
    text=Path(path).read_text(encoding='utf-8', errors='replace')
    authors={}
    for r in rows(text,'wp_users'):
        if len(r)>9: authors[r[0]]=r[9] or 'ಸಂಚಯ ತಂಡ'
    posts=[]; urls=[]; seen_slugs=set(); seen_ids=set()
    for r in rows(text,'wp_posts'):
        if len(r)<23: continue
        post_id, author, date, content, title, supplied_excerpt, status, slug, parent, guid, post_type = r[0],r[1],r[2],r[4],r[5],r[6],r[7],r[11],r[17],r[18],r[20]
        if status!='publish' or post_type not in {'post','page','project'} or not title.strip(): continue
        decoded=unquote(slug).strip('/') or f'post-{post_id}'
        decoded=re.sub(r'[?#/]+','-',decoded)
        if decoded in {'.','..'}: decoded=f'post-{post_id}'
        if post_id in seen_ids: continue
        seen_ids.add(post_id)
        if decoded in seen_slugs: decoded=f'{decoded}-{post_id}'
        seen_slugs.add(decoded)
        cleaned=clean_content(content)
        item={'id':int(post_id),'wpId':int(post_id),'type':post_type,'title':html.unescape(title),'slug':decoded,'date':date,'author':authors.get(author,'ಸಂಚಯ ತಂಡ'),'excerpt':excerpt(cleaned,supplied_excerpt),'content':cleaned}
        posts.append(item)
        old_path='/' + (f'project/{slug}/' if post_type=='project' else f'{slug}/')
        urls.append({'legacy':old_path,'destination':f'/archive/{decoded}/','status':301,'wp_id':int(post_id)})
        urls.append({'legacy':f'/?p={post_id}','destination':f'/archive/{decoded}/','status':301,'wp_id':int(post_id)})
    if not posts: raise SystemExit('No published content extracted; check SQL table prefix and format.')
    posts.sort(key=lambda p:p['date'],reverse=True)
    (ROOT/'src/data/legacy-posts.json').write_text(json.dumps(posts,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    (ROOT/'src/data/legacy-urls.json').write_text(json.dumps(urls,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    with (ROOT/'src/data/legacy-urls.csv').open('w',encoding='utf-8',newline='') as fh:
        writer=csv.DictWriter(fh,fieldnames=['legacy','destination','status','wp_id']); writer.writeheader(); writer.writerows(urls)
    print(f'Extracted {len(posts)} public posts/pages/projects and {len(urls)} URL mappings; no private tables exported.')

if __name__=='__main__':
    if len(sys.argv)!=2: raise SystemExit('usage: migrate_wordpress.py path/to/dump.sql')
    main(sys.argv[1])
