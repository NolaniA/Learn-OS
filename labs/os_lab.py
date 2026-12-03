"""Small bounded, local-only OS demonstrations. Python 3.10+, standard library."""
import argparse, collections, json, os, platform, queue, socket, subprocess, sys, tempfile, threading
from pathlib import Path


def scheduling(jobs, policy, quantum=2):
    # All jobs arrive at time zero; single CPU burst, no context-switch cost.
    if quantum < 1 or any(b <= 0 for _, b in jobs) or len({n for n,b in jobs}) != len(jobs):
        raise ValueError('positive bursts and quantum, unique names required')
    if policy not in ('FCFS','SJF','RR'): raise ValueError('unknown policy')
    bursts = dict(jobs); remaining = dict(jobs); ready = collections.deque(n for n,b in (sorted(jobs,key=lambda j:j[1]) if policy=='SJF' else jobs)); t=0; trace=[]; done={}
    while ready:
        n=ready.popleft(); run=min(remaining[n], quantum) if policy=='RR' else remaining[n]
        trace.append((n,t,t+run)); t+=run; remaining[n]-=run
        if remaining[n]: ready.append(n)
        else: done[n]=t
    return trace, {n: {'waiting':done[n]-b, 'turnaround':done[n]} for n,b in jobs}


def replacement(refs, frames, policy):
    if frames < 1 or policy not in ('FIFO','LRU','OPT'): raise ValueError('invalid replacement parameters')
    cache=[]; faults=0; trace=[]
    for i,p in enumerate(refs):
        hit=p in cache; victim=None
        if hit:
            if policy=='LRU': cache.remove(p); cache.append(p)
        else:
            faults+=1
            if len(cache)==frames:
                if policy=='OPT':
                    future=refs[i+1:]; victim=max(cache,key=lambda x:future.index(x) if x in future else float('inf'))
                else: victim=cache[0]
                cache.remove(victim)
            cache.append(p)
        trace.append((p,hit,victim,tuple(cache)))
    return faults, trace


def translate(address, mappings, page_size=4096):
    if address<0 or page_size<=0: raise ValueError('invalid address/page size')
    vpn,offset=divmod(address,page_size)
    return vpn,offset,None if vpn not in mappings else mappings[vpn]*page_size+offset


def has_cycle(graph):
    active=set(); seen=set()
    def visit(n):
        if n in active: return True
        if n in seen: return False
        seen.add(n); active.add(n)
        if any(visit(m) for m in graph.get(n,[])): return True
        active.remove(n); return False
    return any(visit(n) for n in graph)


def disk_order(requests, start, policy):
    pending=list(requests); order=[]; movement=0
    while pending:
        n=pending[0] if policy=='FCFS' else min(pending,key=lambda x:abs(x-start))
        pending.remove(n); movement+=abs(n-start); start=n; order.append(n)
    return order,movement


def race():
    value=[0]; barrier=threading.Barrier(2)
    def unsafe():
        old=value[0]; barrier.wait(); value[0]=old+1
    ts=[threading.Thread(target=unsafe) for _ in range(2)]
    for t in ts: t.start()
    for t in ts: t.join()
    lost=value[0]; value[0]=0; lock=threading.Lock()
    def safe():
        with lock: value[0]+=1
    ts=[threading.Thread(target=safe) for _ in range(2)]
    for t in ts: t.start()
    for t in ts: t.join()
    print('unsafe:',lost,'locked:',value[0]); return lost,value[0]


def main():
    p=argparse.ArgumentParser(description=__doc__); p.add_argument('lab',choices='info process schedule threads race queue deadlock ipc paging memory replace files disk durable socket'.split()); p.add_argument('--quantum',type=int,default=2); p.add_argument('--frames',type=int,default=3); p.add_argument('--address',type=lambda x:int(x,0),default=0x1234); a=p.parse_args()
    if a.quantum<1 or a.frames<1 or a.address<0: p.error('positive quantum/frames and nonnegative address required')
    if a.lab=='info': print(platform.platform(),platform.machine(),'logical CPUs:',os.cpu_count())
    elif a.lab=='process':
        print('parent:',os.getpid(),flush=True); r=subprocess.run([sys.executable,'-c','import os,sys; print("child:",os.getpid(),"parent:",os.getppid()); sys.exit(7)']); print('exit:',r.returncode)
    elif a.lab=='schedule':
        for policy in ('FCFS','SJF','RR'): print(policy,*scheduling([('A',5),('B',3),('C',1)],policy,a.quantum),sep='\n')
    elif a.lab=='threads':
        b=threading.Barrier(3)
        def worker(): print('PID',os.getpid(),'native TID',threading.get_native_id()); b.wait()
        ts=[threading.Thread(target=worker) for _ in range(2)]
        for t in ts:t.start()
        b.wait()
        for t in ts:t.join()
    elif a.lab=='race': race()
    elif a.lab=='queue':
        q=queue.Queue(maxsize=2); received=[]
        def consume():
            while True:
                item=q.get()
                try:
                    if item is None:return
                    received.append(item); print('consume',item)
                finally:q.task_done()
        t=threading.Thread(target=consume); t.start()
        for i in range(5):q.put(i); print('produce',i)
        q.put(None); q.join(); t.join(); print('received',received)
    elif a.lab=='deadlock': print('cycle:',has_cycle({'A':['B'],'B':['A']}),'acyclic:',has_cycle({'A':['B'],'B':[]}))
    elif a.lab=='ipc':
        r=subprocess.run([sys.executable,'-c','import sys; print(sys.stdin.read().strip().upper())'],input='hello child\n',text=True,capture_output=True,check=True); print('child response:',r.stdout.strip())
    elif a.lab=='paging':
        v,o,physical=translate(a.address,{1:5,2:7}); print('VPN:',v,'offset:',hex(o),'physical:',hex(physical) if physical is not None else 'unmapped (fault in model)')
    elif a.lab=='memory':
        try:
            import resource
            print('minor faults before:',resource.getrusage(resource.RUSAGE_SELF).ru_minflt)
        except ImportError:resource=None
        data=bytearray(8*1024*1024)
        for i in range(0,len(data),4096):data[i]=1
        print('touched bytes:',len(data))
        if resource: print('minor faults after:',resource.getrusage(resource.RUSAGE_SELF).ru_minflt)
    elif a.lab=='replace':
        for policy in ('FIFO','LRU','OPT'): print(policy,*replacement([7,0,1,2,0,3,0,4,2,3,0,3,2],a.frames,policy),sep='\n')
    elif a.lab=='files':
        with tempfile.TemporaryFile() as f:
            f.write(b'abcdef'); f.flush(); f.seek(0); dup=os.dup(f.fileno())
            try: print(os.read(dup,2),os.read(f.fileno(),2),'shared offset:',os.lseek(dup,0,os.SEEK_CUR))
            finally:os.close(dup)
    elif a.lab=='disk':
        for policy in ('FCFS','SSTF'): print(policy,disk_order([98,183,37,122,14,124,65,67],53,policy))
    elif a.lab=='durable':
        with tempfile.TemporaryDirectory() as d:
            tmp=Path(d)/'temp'; dst=Path(d)/'data.json'
            with tmp.open('w') as f:json.dump({'saved':True},f); f.flush(); os.fsync(f.fileno())
            os.replace(tmp,dst)
            if os.name=='posix':
                fd=os.open(d,os.O_RDONLY)
                try:os.fsync(fd)
                finally:os.close(fd)
            print(dst.read_text())
    elif a.lab=='socket':
        with socket.socket() as server:
            server.bind(('127.0.0.1',0)); server.listen(); server.settimeout(3)
            with socket.create_connection(server.getsockname(),timeout=3) as client:
                client.sendall(b'hello'); client.shutdown(socket.SHUT_WR)
                with server.accept()[0] as peer:
                    peer.settimeout(3)
                    with peer.makefile('rb') as f: data=f.read()
                    peer.sendall(data.upper()); peer.shutdown(socket.SHUT_WR)
                with client.makefile('rb') as f: print('endpoint:',server.getsockname(),'reply:',f.read())

if __name__=='__main__':main()
