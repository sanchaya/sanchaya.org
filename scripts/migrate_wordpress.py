#!/usr/bin/env python3
"""Extract only public WordPress content. Never copies the dump or private tables."""
from __future__ import annotations
import csv, html, json, re, sys
from pathlib import Path
from urllib.parse import unquote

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

def insert_block(text: str, table: str) -> str:
    marker=f"INSERT INTO `{table}` VALUES\n"
    start=text.find(marker)
    if start<0: return ''
    start+=len(marker); end=text.find(';\n',start)
    return text[start:end]

def clean_content(raw: str) -> str:
    raw=re.sub(r'\[/?et_pb[^\]]*\]', '', raw)
    raw=re.sub(r'<(script|style|iframe)[^>]*>.*?</\1>', '', raw, flags=re.I|re.S)
    raw=re.sub(r'\s(on\w+|style)=("[^"]*"|\'[^\']*\')', '', raw, flags=re.I)
    raw=raw.replace('http://sanchaya.org','https://sanchaya.org').replace('http://sanchaya.net','https://sanchaya.org')
    return raw.strip()

def excerpt(content: str, supplied: str) -> str:
    source=supplied or re.sub(r'<[^>]+>', ' ', content)
    source=html.unescape(re.sub(r'\s+', ' ', source)).strip()
    return source[:220] + ('…' if len(source)>220 else '')

def main(path: str):
    text=Path(path).read_text(encoding='utf-8', errors='replace')
    authors={}
    for r in tuples(insert_block(text,'wp_users')):
        if len(r)>9: authors[r[0]]=r[9] or 'ಸಂಚಯ ತಂಡ'
    posts=[]; urls=[]
    for r in tuples(insert_block(text,'wp_posts')):
        if len(r)<23: continue
        post_id, author, date, content, title, supplied_excerpt, status, slug, parent, guid, post_type = r[0],r[1],r[2],r[4],r[5],r[6],r[7],r[11],r[17],r[18],r[20]
        if status!='publish' or post_type not in {'post','page','project'} or not title.strip(): continue
        decoded=unquote(slug).strip('/') or f'post-{post_id}'
        decoded=re.sub(r'[?#/]+','-',decoded)
        cleaned=clean_content(content)
        item={'id':int(post_id),'type':post_type,'title':html.unescape(title),'slug':decoded,'date':date,'author':authors.get(author,'ಸಂಚಯ ತಂಡ'),'excerpt':excerpt(cleaned,supplied_excerpt),'content':cleaned}
        posts.append(item)
        old_path='/' + (f'project/{slug}/' if post_type=='project' else f'{slug}/')
        urls.append({'legacy':old_path,'destination':f'/archive/{decoded}/','status':301,'wp_id':int(post_id)})
        urls.append({'legacy':f'/?p={post_id}','destination':f'/archive/{decoded}/','status':301,'wp_id':int(post_id)})
    posts.sort(key=lambda p:p['date'],reverse=True)
    (ROOT/'src/data/legacy-posts.json').write_text(json.dumps(posts,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    (ROOT/'src/data/legacy-urls.json').write_text(json.dumps(urls,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    with (ROOT/'src/data/legacy-urls.csv').open('w',encoding='utf-8',newline='') as fh:
        writer=csv.DictWriter(fh,fieldnames=['legacy','destination','status','wp_id']); writer.writeheader(); writer.writerows(urls)
    print(f'Extracted {len(posts)} public posts/pages/projects and {len(urls)} URL mappings; no private tables exported.')

if __name__=='__main__':
    if len(sys.argv)!=2: raise SystemExit('usage: migrate_wordpress.py path/to/dump.sql')
    main(sys.argv[1])
