extends Node2D
# Retain each courtyard as a static canvas. Only the camera transform changes between attacks.
const SMOKE=preload("res://art/halo.png")
const E=Vector2.RIGHT
const S=Vector2.DOWN
const PALE=Color("fffbe4")
const WASH=[Color("345f55"),Color("774723"),Color("484f68")]
const FOIL=[Color("467e6b"),Color("a46025"),Color("9e692d")]
const MOSS=[Color("386f65"),Color("9e512d"),Color("3d5b73")]
var k=-1
var tone=Color.WHITE
var metal=Color.WHITE
var blue=Color.WHITE
var project=.00016

func show_scene(n):
	if n==k:return
	k=n
	tone=WASH[n]
	metal=FOIL[n]
	blue=MOSS[n]
	project=.000145 if n==0 else .000174
	queue_redraw()

func r(i):return fposmod(sin(183.*float(i)+142.01)*56927.6123,1.)
func tint(c,a):return Color(c,a)
func orient(a):return Vector2.from_angle(a)
func pos(p):
	var z=1./(1.-p.y*project)
	return Vector2(p.x,p.y*.564)*z
func plot(path,col,w,close=false,bevel=0.):
	if path.size()<2 or col.a<.005:return
	var verts=PackedVector2Array()
	for j in path:verts.append(pos(j))
	if close:verts.append(pos(path[0]))
	if bevel>.001:
		var light=PackedVector2Array()
		for p in verts:light.append(p+S*(.8+.47*w))
		draw_polyline(light,tint(PALE,bevel),maxf(1.,.78*w),true)
	draw_polyline(verts,col,w,true)
func fill(path,c):
	var pts=PackedVector2Array()
	for p in path:pts.append(pos(p))
	draw_colored_polygon(pts,c)
func stroke(a,b,c,w=1.,relief=.0):plot([a,b],c,w,false,relief)
func circle(o,size,c,w=1.2,arc=0.,length=TAU,hi=.0):
	var ct=maxi(6,int(maxf(26.,size*.4)*length/TAU))
	var pts=PackedVector2Array()
	for j in range(ct+1):pts.append(o+size*orient(arc+length*j/ct))
	plot(pts,c,w,false,hi)
func mark(o,ax,len1,breadth,col,w=1.4,full=false):
	var d=ax.orthogonal()*breadth
	var points=[o-ax*len1,o+d,o+ax*len1,o-d]
	if full:fill(points,col)
	else:plot(points,col,w,true,.24)
func haze(p,w,h,c,a):
	draw_texture_rect(SMOKE,Rect2(pos(p)-Vector2(w,h)*.5,Vector2(w,h)),false,tint(c,a))
func pavement():
	# Slabs with staggered joints. Keep the central fighting lane paler.
	var pitch=142. if k==1 else 164.
	for j in range(-5,6):
		for i in range(-6,6):
			var n=36*j+i
			var x=(i+(j&1)*.5)*pitch*1.68
			var y=j*pitch+32.
			var w=pitch*1.68
			var a=Vector2(x,y)
			var b=a+E*w
			var c=b+S*pitch
			var d=a+S*pitch
			var opacity=(.5+.5*smoothstep(192.,648.,(a+Vector2(w,pitch)*.5).length()))*(.71+r(n+.42)*.32)
			fill([a,b,c,d],tint(PALE if r(n+.8)>.48 else tone,(.007+.042*r(n+.3))*opacity))
			if y<-450. or y>628.:opacity*=.4
			plot([b,(a+b)*.5+S*r(n),a,a.lerp(d,.57)+E*r(n+71),d],tint(tone,.155*opacity),1.4,false,.43*opacity)
			if r(n+1.)>.48:
				var p=a+S*r(n+.31)*pitch
				var f=1 if r(n+.381)>.5 else -1
				plot([p,p+Vector2(11*f,-5),p+Vector2(18*f,-3),p+Vector2(33*f,-23)],tint(tone,.16*opacity),1.1)
			if r(n)>.5:
				stroke(a+E*3,a+E*(w*.36),tint(tone,.106*opacity),2.5)
	for i in 97:
		var a=Vector2(r(i+89)*2000.-1000.,r(i+58.1)*1450.-675.)
		if a.length()<390:continue
		haze(a,86.+r(i+8.6)*141,39.+r(i+.59)*32,blue,.059)
		for j in 3:
			var b=a+Vector2(r(108*i+j)*103.,r(6*i+j+2.31)*42.)
			stroke(b,b+E*(1.+7.*r(j+i+.56)),tint(tone,.14),r(i+j+12)*1.7+.4)
func waterlines():
	for i in 23:
		var p=Vector2((340.+557.*r(i+1.38))*(-1 if i%2 else 1),r(i+16)*1250.-627.)
		var sz=46.+64.*r(i+23)
		for j in 3:
			var a=.26*j+2.*PI*r(i+2.1)
			circle(p,sz+j*14.,tint(blue,.16-.033*j),1.4,a,4.6,.57)
		if i in [2,5,11,17]:
			for j in 3:
				var q=p+orient(j*2.2+i)*(.42*sz)
				var size=16.+22.*r(j+i)
				var start=r(i*5+j+2)*TAU
				var poly=[q]
				for h in 23:
					var dir=start+6.04*h/22.
					poly.append(q+orient(dir)*size*(1.+.13*sin(dir*5.)+.052*cos(dir*11.)))
				fill(poly,tint(blue,.17+.12*r(i+j+3.)))
				plot(poly,tint(blue,.18),1.)
				for d in 4:
					stroke(q,q+orient(start+d*1.24)*size*.9,tint(PALE,.55),1.1)
	for i in range(34):
		var p=Vector2(1720*r(i+19.)-860.,r(i+17.7)*1330.-636.)
		if p.length()<340.:continue
		var l=21.+115.*r(i+.75)
		plot([p,p+E*l*.27-S*3.,p+E*l*.74+S*1.2,p+E*l],tint(PALE,.72),1.45)
		stroke(p+S*4,p+S*4+E*l*.5,tint(blue,.14),1.)
func edge_frame(x,y,corner,c,w,high):
	var path=[]
	for st in [Vector2(1,-1),Vector2(1,1),Vector2(-1,1),Vector2(-1,-1)]:
		var p=Vector2(x-corner,y)*st
		var q=Vector2(x,y-corner)*st
		if st.x*st.y<0.:path.append(p);path.append(q)
		else:path.append(q);path.append(p)
	plot(path,tint(c,high),w,true,.5)
func knot(p,x,y,scale,a):
	var v=x*scale
	var u=y*scale
	var coords=[[0,0],[0,58],[15,58],[15,15],[60,15],[60,45],[31,45],[31,30],[46,30]]
	for j in 2:
		var pts=[]
		for q in coords:pts.append(p+(v*q[0]+u*q[1]) if j==0 else p+(v*q[1]+u*q[0]))
		plot(pts,tint(metal,a),2.55,false,.53)
func rosette(p,rad,a):
	circle(p,rad*1.1,tint(tone,a*.79),1.45,0.,TAU,.34)
	circle(p,rad,tint(metal,a),2.3)
	circle(p,rad*.51,tint(metal,a),1.35)
	for j in 8:
		var v=orient(j*PI/4.)
		mark(p+v*rad*.61,v,rad*.31,rad*.143,tint(metal,a*.82),1.24,true)
	mark(p,E,rad*.3,rad*.3,tint(blue,a),1.,true)
func altar():
	var w=[740.,690.,724.][k]
	var h=[500.,453.,468.][k]
	var bevel=[197.,76.,122.][k]
	var f=.74 if k==0 else .94
	edge_frame(w+22,h+22,bevel+13,tone,1.2,.27*f)
	edge_frame(w+14,h+14,bevel+8,metal,4.15,.48*f)
	edge_frame(w+9,h+9,bevel+5,metal,1.4,.33*f)
	edge_frame(w-6,h-6,bevel-4,tone,2.8,.34*f)
	edge_frame(w-13,h-13,bevel-8,metal,1.4,.39*f)
	for s in [-1.,1.]:
		for u in [-1.,1.]:
			var x=-s*E
			var y=-u*S
			var p=Vector2(s*w,h*u)
			var a=p+x*(bevel+9.)+y*21.
			var b=p+y*(bevel+9.)+x*21.
			# Folded corner inlays and linked meanders.
			plot([a+x*170,a,a+y*18.,b+x*18.,b,b+y*127.],tint(metal,.42*f),2.5,false,.49)
			var v=p+(x+y)*(bevel*.5+36.)
			rosette(v,28.*(1.1 if k==2 else 1.),.62*f)
			for e in 2:
				var main=x if e==0 else y
				var cross=y if e==0 else x
				var base=(a if e==0 else b)+main*9.+cross*7.
				knot(base,main,cross,.69,.56*f)
				stroke(base+main*51.+cross*12.,base+main*133.+cross*12.,tint(tone,.32*f),1.5,.46)
				mark(base+main*142.+cross*12.,main,11.,5.,tint(metal,.56*f),1.4,true)
		var cx=E*s*w
		var cy=S*s*h
		for j in 2:
			var p=cx if j==0 else cy
			var ex=E*s if j==0 else S*s
			var ey=ex.orthogonal()
			for y in [-1,1]:
				var q=ey*y
				plot([p+q*145.,p+q*74.,p+q*57.+ex*17.,p+q*37.+ex*17.,p+ex*52.],tint(tone,.37*f),1.88,false,.51)
				plot([p+q*139.-ex*22.,p+q*67.-ex*22.,p+q*48.-ex*40.,p+q*30.-ex*40.,p-ex*69.],tint(metal,.53*f),1.88,false,.5)
				stroke(p+q*84.-ex*3.,p+q*133.-ex*3.,tint(metal,.42*f),3.12)
			fill([p+ex*43.,p+ey*48.,p-ex*57.,p-ey*48.],tint(PALE,.58*f))
			mark(p,ex,42.,44.,tint(tone,.47*f),2.)
			mark(p,ex,30.,30.,tint(metal,.49*f),3.)
			mark(p,ex,13.,13.,tint(tone,.54*f),1.5,true)
			mark(p,ex,6.,6.,tint(PALE,.93),1.4,true)

func ornament(p,facing,sz,alpha):
	var side=facing.orthogonal()
	for s in [-1.,1.]:
		var q=side*s
		var coords=[[0.,0.],[.09,.13],[.27,.17],[.39,.34],[.6,.41],[.76,.35],[.8,.26],[.73,.19],[.64,.19],[.61,.25],[.66,.27]]
		var pts=[]
		for a in coords:pts.append(p+(q*a[0]+facing*a[1])*sz)
		plot(pts,tint(metal,alpha),2.,false,.37)
		plot([p+facing*sz*.08,p+q*sz*.29+facing*sz*.1,p+q*sz*.52+facing*sz*.06,p+q*sz*.97+facing*sz*.16],tint(tone,alpha*.91),1.52,false,.4)
	mark(p+facing*sz*.31,facing,sz*.23,sz*.083,tint(metal,alpha),1.,true)
func trigram(p,axis,j):
	var u=axis.orthogonal()
	for h in range(3):
		var c=p+axis*(h-1)*11.
		var clr=tint(tone,.38)
		if (([5,0,3,6,2,7,4,1][j]>>h)&1)==0:
			for s in [-1,1]:stroke(c+u*7.*s,c+u*34.*s,clr,5.,.48)
		else:stroke(c-u*34.,c+u*34.,clr,5.,.48)
func rosette_field():
	var zero=Vector2.ZERO
	var rad=[388.,368.,387.][k]
	var intensity=[.71,.83,.89][k]
	for s in [-1.,1.]:
		for u in [-1.,1.]:
			var dir=Vector2(s,0)
			var q=Vector2(0,u)
			var p=dir*(rad+12.)
			plot([p+q*75.,p+dir*35.+q*40.,p+dir*95.+q*40.,p+dir*135.,p+dir*267.],tint(metal,.32*intensity),1.9,false,.27)
			plot([p+q*97.,p+dir*47.+q*53.,p+dir*99.+q*53.,p+dir*131.+q*21.],tint(tone,.22*intensity),1.5,false,.31)
			ornament(dir*533.+q*255.,q,86.,.42*intensity)
			ornament(dir*533.+q*255.,-q,86.,.42*intensity)
			if u==1:rosette(p+dir*83.,28.,.49*intensity)
	for l in [[22.,1.25,.24],[14.,3.5,.39],[7.,1.46,.46],[-1.,1.63,.35],[-44.,1.5,.36],[-53.,2.6,.26],[-59.,1.35,.33],[-82.,1.2,.25]]:
		circle(zero,rad+l[0],tint(tone if l[0] in [7.,-44.,-82.] else metal,l[2]*intensity),l[1],0.,TAU,.36)
	for j in range(8):
		var a=j*TAU/8.
		var axis=orient(a)
		if k==2:trigram(axis*(rad-22.),axis,j)
		elif k==1:
			mark(axis*(rad-23),axis,20.,33.,tint(metal,.38),2.2)
			mark(axis*(rad-23),axis,12.,18.,tint(blue,.25),1.,true)
		else:
			mark(axis*(rad-23),axis,15.,35.,tint(blue,.31),2.)
			mark(axis*(rad-23),axis,9.,19.,tint(metal,.33),1.,true)
		circle(zero,rad-20.,tint(metal,.29*intensity),2.5,a+.136,.51,.38)
		circle(zero,rad-26.,tint(tone,.24*intensity),1.1,a+.144,.497,.2)
		for e in [1,-1]:
			var h=orient(a+.126*e)
			mark(h*(rad-22.),h,8.,6.,tint(metal,.43*intensity),1.,true)
		for m in 11:
			var v=orient(a+(m+1)*PI/48.)
			stroke(v*(rad-61.),v*(rad-66.-(9 if m%3==2 else 1)),tint(tone,.33*intensity),1.8 if m%3==2 else 1.15)
		if k==2:
			axis=orient(a+PI/8)
			ornament(axis*(rad-88.),-axis,91.,.31)
			plot([axis*(rad-145.),orient(a+PI/4)*(rad-100.),orient(a+PI*3/8)*(rad-145.)],tint(blue,.14),1.4,false,.34)
		if k==1:
			plot([axis*(rad-92.),orient(a+PI/8.)*(rad-150.),orient(a+PI/4.)*(rad-92.)],tint(tone,.22),1.61,false,.38)
			plot([axis*(rad-103.),orient(a+PI/8.)*(rad-165.),orient(a+PI/4.)*(rad-103.)],tint(metal,.26),2.5,false,.36)
			ornament(axis*(rad-115.),-axis,64.,.29)
		if k==0:
			# Nested, open lotus petals carved under the water.
			var n=axis.orthogonal()
			for e in [-1.,1.]:
				var points=[]
				var x=axis*(rad-88.)
				for l in 23:
					var h=l/22.
					points.append(x.bezier_interpolate(x*.66+n*e*60.,axis*101.+n*e*97.,axis*52.,h))
				plot(points,tint(blue,.171),1.85,false,.45)
				plot([x*.92,x*.64+n*e*31.,x*.22],tint(metal,.152),1.3)
	if k!=2:
		for i in [0,1]:circle(zero,121.+i*9.,tint(tone,.161),1.72,0.,TAU,.28)
		rosette(zero,80.,.235)
func _draw():
	if k<0:return
	if k==0:waterlines()
	else:pavement()
	altar()
	rosette_field()
