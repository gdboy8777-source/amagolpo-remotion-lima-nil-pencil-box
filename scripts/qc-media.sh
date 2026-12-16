#!/usr/bin/env bash
# usage: qc-media.sh file.mp4 WIDTH HEIGHT FPS [expected_seconds] — automated metadata QC. Human visual review is separate and mandatory.
set -euo pipefail
f=$1; W=$2; H=$3; FPS=$4; EXP=${5:-}
j=$(ffprobe -v error -show_streams -show_format -of json "$f")
python3 - "$j" "$W" "$H" "$FPS" "$EXP" <<'P'
import json,sys
d=json.loads(sys.argv[1]); W,H,FPS=int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); exp=sys.argv[5]
v=[s for s in d['streams'] if s['codec_type']=='video']; a=[s for s in d['streams'] if s['codec_type']=='audio']
errs=[]
if not v: errs.append('no video stream')
else:
    v=v[0]; n,dn=map(int,v['r_frame_rate'].split('/'))
    if (v['width'],v['height'])!=(W,H): errs.append(f"resolution {v['width']}x{v['height']} != {W}x{H}")
    if round(n/dn)!=FPS: errs.append(f"fps {n/dn} != {FPS}")
    if v['codec_name']!='h264': errs.append('codec '+v['codec_name'])
if not a: errs.append('no audio stream')
dur=float(d['format']['duration'])
if exp and abs(dur-float(exp))>0.25: errs.append(f"duration {dur:.2f}s != expected {float(exp):.2f}s")
print(json.dumps({'duration_s':round(dur,3),'size_MB':round(int(d['format']['size'])/1e6,1),'video':v and {k:v[k] for k in ('codec_name','width','height','r_frame_rate','pix_fmt')},'audio':a and {k:a[0][k] for k in ('codec_name','sample_rate','channels')}},indent=1))
if errs: print('QC FAIL:',errs); sys.exit(1)
print('QC PASS (metadata)')
P
