import subprocess, os, sys
S=os.path.expanduser('~/Documents/GitHub/a-publier/Mottalib-10M/contipartitaiva.it')
B=os.path.expanduser('~/Documents/GitHub/reports/trame-2026-11-27/banc-D/_trame')
T=os.path.expanduser('~/Documents/GitHub/_trame/_template')
F=sys.argv[1:]
for f in F:
    try: b=subprocess.run(['git','-C',B,'show','6bc88c2:_template/'+f],capture_output=True,check=True).stdout
    except subprocess.CalledProcessError: b=None
    s=open(os.path.join(S,f),'rb').read() if os.path.exists(os.path.join(S,f)) else None
    t=open(os.path.join(T,f),'rb').read() if os.path.exists(os.path.join(T,f)) else None
    print(f, 'site' if s else '-', 'base' if b else '-', 'trame' if t else '-',
          'site==base' if s==b and s else ('site==trame' if s==t and s else 'site differs'),
          'base==trame' if b==t else 'changed')
