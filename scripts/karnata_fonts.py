"""Cut each Karnata font down to the letters of its homepage line. Run again after changing a line in karnata-fonts.json.
Needs curl, and pip install fonttools brotli"""
import json, pathlib, subprocess, tempfile

out = pathlib.Path('public/karnata-fonts')
out.mkdir(parents=True, exist_ok=True)
for font in json.loads(pathlib.Path('src/data/karnata-fonts.json').read_text('utf8')):
    with tempfile.NamedTemporaryFile(suffix='.ttf') as full:
        subprocess.run(['curl', '-fsSL', '-o', full.name, f"https://fonts.sanchaya.net/Fonts/{font['page']}/{font['file']}"], check=True)
        # The extra code points are the parts that browsers split two-part vowel signs into, such as ೇ into ೆ and ೕ.
        # All name records stay: they carry the copyright and the Open Font License.
        subprocess.run(['pyftsubset', full.name, f"--text={font['line']}", '--unicodes=0CBF,0CC2,0CC6,0CD5,0CD6',
                        '--layout-features=*', '--name-IDs=*',
                        '--flavor=woff2', f"--output-file={out / font['id']}.woff2"], check=True)
