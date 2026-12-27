extends "res://code/brush.gd"

const ARENA=Rect2(-445,-245,2794,1774)
const MOB_H=[63.,72.,69.,78.]
const CAST_NAMES=["星","震","焚","魂"]
var effects:Array=[]
var cam:=War.MID
var mag:=1.
var trauma:=0.
var freeze:=0.
var stop_dir:=Vector2.RIGHT
var tear:=0.
var tear_at:=Vector2.ZERO
var tear_dir:=Vector2.RIGHT
var tear_level:=0.
var screen:ColorRect
var harm:=0.
var white:=0.
var calm:=false
var points_fps:=0
var played_moves:={}
var numbers:=0
var alpha:=1.
var scales:Sprite2D
var recoil:=0.
var bucket:=PackedInt32Array()
var next_id:=PackedInt32Array()
var sprite_pos:=PackedVector2Array()
# One textured triangle list for the Y-sorted crowd. Reuse all arrays.
var m_vtx:=PackedVector2Array()
var m_uv:=PackedVector2Array()
var m_col:=PackedColorArray()
var m_idx:=PackedInt32Array()
var no_bones:=PackedInt32Array()
var no_weights:=PackedFloat32Array()



func setup_screen():
	next_id.resize(War.CAP)
	m_vtx.resize(War.CAP*4)
	m_uv.resize(War.CAP*4)
	m_col.resize(War.CAP*4)
	m_idx.resize(War.CAP*6)
	for i in War.CAP:
		var off:=i*6
		var a0:=i*4
		m_idx[off]=a0
		m_idx[off+1]=a0+1
		m_idx[off+2]=a0+2
		m_idx[off+3]=a0
		m_idx[off+4]=a0+2
		m_idx[off+5]=a0+3
	bucket.resize(145)
	sprite_pos.resize(War.CAP)
	scales=Sprite2D.new()
	scales.texture=art.guan
	scales.hframes=4
	scales.vframes=4
	scales.visible=false
	scales.material=ShaderMaterial.new()
	scales.material.shader=preload("res://code/runes.gdshader")
	add_child(scales)
	screen=ColorRect.new()
	screen.mouse_filter=Control.MOUSE_FILTER_IGNORE
	screen.top_level=true
	screen.visible=false
	screen.material=ShaderMaterial.new()
	screen.material.shader=preload("res://code/rift.gdshader")
	add_child(screen)
	screen.position=O

func sync_screen():
	screen.visible=w!=null and tear>0 and !low and !calm
	if !screen.visible: return
	screen.size=sz
	var shader:=screen.material as ShaderMaterial
	shader.set_shader_parameter("resolution",sz)
	shader.set_shader_parameter("focus",tear_at*mag+position/render_factor)
	shader.set_shader_parameter("cut",tear_dir)
	shader.set_shader_parameter("phase",clampf(1.-tear/.59,0.,1.))
	shader.set_shader_parameter("void_strength",tear_level)
	shader.set_shader_parameter("shine",Vector3(tint.r,tint.g,tint.b))

func arc_event(e:Array):
	var tag:String=e[0]
	var p:Vector2=e[1]
	var v:Vector2=e[2]
	var duration:=.31
	match tag:
		"hit": duration=.16
		"crit": duration=.47
		"block","intercept","shatter": duration=.392
		"call": duration=.42
		"soulstrike": duration=.23
		"fall": duration=.46 if e[4]<3 else .66
		"strike": duration=.245
		"relic": duration=.52
		"pulse","smash","contact","wound","flight","parry","thread","dash": duration=.31
		"burst","arrival","victory": duration=.68
		_: return
	var time:=0.
	if tag=="smash":
		e.append(w.dest)
		e.append(w.marks.duplicate())
	if tag=="fall" and e[4]>=3: time=-minf(.095,p.distance_to(w.focus)*.00024)
	effects.append([e,time,duration])

func view(dt:float):
	var c:=w.cast
	var shift:=1.
	if c>=0:
		shift=1.-.19*smoothstep(.04,.48,c)+.09*smoothstep(.78,1.04,c)+.10*smoothstep(1.16,1.6,c)
	var goal:=w.prev_pos.lerp(w.pos,alpha)
	if w.boss and w.pos.distance_to(w.bp)<624: goal=goal.lerp(w.prev_bp.lerp(w.bp,alpha),.175)
	if c>0 and c<1.25: goal=goal.lerp(w.focus,.68)
	cam=cam.lerp(goal,1.-exp(-dt*9.1))
	mag=(1.085 if w.mode!=2 else .87)*(1. if calm else shift+recoil*.022)*maxf(1.,sz.y/802.)
	mag=maxf(mag,sz.x/2530.)
	var at:=Vector2(sz.x*.5,sz.y*.53)-cam*mag
	at.x=clampf(at.x,sz.x-ARENA.end.x*mag,-ARENA.position.x*mag)
	at.y=clampf(at.y,sz.y-ARENA.end.y*mag,-ARENA.position.y*mag)
	if trauma>.1 and !calm: at+=trauma*(stop_dir*cos(clock*119.)+stop_dir.orthogonal()*.41*sin(clock*98.))
	position=(at*render_factor).round()
	scale=Vector2.ONE*(mag*render_factor)
	sync_screen()

func _draw():
	if !w: return
	var c:=w.cast
	var dark:=0.
	if c>0: dark=smoothstep(0.,.36,c)*(.31+.31*smoothstep(.73,1.,c))*(1.-smoothstep(1.04,1.48,c))
	var mood:=.915-dark
	draw_texture_rect(art.field,ARENA,false,Color(.76*mood,.8*mood,.86*mood+.014))
	draw_rect(Rect2(War.MIN_POS-Vector2(36,39),War.MAX_POS-War.MIN_POS+Vector2(72,78)),Color("f5c17878"),false,2.)
	if !low:
		for j in 23:
			var p:=Vector2(fposmod(j*397+31*w.t,1960.),1200.-fposmod(j*173+37*w.t,1230.))
			draw_line(p,p+Vector2(-2,4),a(GOLD,.44+.36*sin(j+w.t*4)),1.8)
	if c>=0: big_art(c,false)
	if w.boss and w.bmode==1: danger(false)
	troops()
	if w.route==2 and c>=0:
		var sign1:float=-1. if w.cast_dir.x<0. else 1.
		var swell:=smoothstep(0.,.29,c)-smoothstep(.32,.52,c)+smoothstep(.61,.99,c)
		var h:=201.+swell*244.
		var pt:=w.pos+Vector2(-sign1*(49.+swell*62.),-60.-84.*swell)
		var vision:=smoothstep(0.,.26,c)*(1.-smoothstep(.98,1.38,c))*(.31+.65*swell)
		icon("avatar",pt,Vector2.ONE*h,Color(1.28,1.12,1.08,vision),.07*sin(c*7.)*sign1,sign1<0)
	if w.boss: general()
	var bits:=0
	for fx in effects:
		if fx[1]<0: continue
		if low and (fx[0][0]=="hit" or fx[0][0]=="fall"):
			bits+=1
			if bits>(10 if render_factor<.55 else 21): continue
		effect(fx[0],fx[1]/fx[2])
	player()
	if w.route==0 and !w.blades.is_empty(): swords()
	if c>=0: big_art(c,true)
	if w.boss and w.bmode==1: danger(true)
	for ball in w.shots:
		var p:Vector2=ball[0]
		p.y-=21.
		var r:=18. if ball[3] else 12.
		var n:Vector2=ball[1].normalized()
		if low:
			draw_line(p,p-n*32,Color("ff3c11d9"),6)
			draw_circle(p,r*.79,Color("ff6731"))
			draw_circle(p,r*.43,IVORY)
		else:
			beam(p,p-n*37,Color("ff351c9a"),6)
			halo(p,r*2.3,Color("ff4315"))
			draw_circle(p,r*.7,Color("ff6935"))
			draw_circle(p,r*.38,IVORY)

func troops():
	# Reuse Y buckets, shader-free flash and one shared sheet. Offscreen units
	# still simulate. Decouple the render interpolation from the fixed tick.
	var area:=Rect2(-position/(mag*render_factor),sz/mag).grow(75)
	var texture:Texture2D=art.minions
	var red:=Color("ff6640")
	var shown:=0
	var rings:=0
	bucket.fill(-1)
	for i in War.CAP:
		if w.life[i]<=0: continue
		var p:=w.oldmob[i].lerp(w.mobpos[i],alpha)
		if !area.has_point(p): continue
		var h:float=MOB_H[w.race[i]]
		var f:=w.tele[i]
		var level:=clampi(int(p.y*.125),0,144)
		next_id[i]=bucket[level]
		bucket[level]=i
		sprite_pos[i]=p
		shown+=1
		if f>0:
			if w.race[i]==2:
				draw_line(p,w.sights[i],Color("ff8058a9"),2.)
				ring(w.sights[i],26.,.79,a(red,.8),2)
			elif rings<(4 if low else 10):
				ring(p,25+f*40,.66,red,2.3)
				rings+=1
		if !low and (w.count<165 or w.tele[i]>0 or w.airborne[i]>0):
			draw_texture_rect(art.halo,Rect2(p-Vector2(h*.55,h*.21),Vector2(h*1.1,h*.42)),false,Color(0.,0.,.04,.88))
	var n:=0
	for k in bucket.size():
		var i:=bucket[k]
		while i>=0:
			var p:=sprite_pos[i]
			var typ:=w.race[i]
			var h:float=MOB_H[typ]*(.91 if render_factor<=.5 and shown>180 else 1.)
			var flip:=p.x>w.pos.x
			var wave:=sin((w.t+alpha*War.DT)*(9.6+typ)+i*3.1)
			p.y+=absf(wave)*3.6
			p.x+=wave*1.6
			var col:=Color.WHITE
			if w.tele[i]>0:
				col=Color(1.55,1,.67)
				p+=p.direction_to(w.pos)*(-6. if w.tele[i]>.1 else 9.)
			elif w.snare[i]>0: col=Color(.54,1.49,1.28)
			if w.airborne[i]>0.: p.y-=54.*sin(w.airborne[i]*PI/.42)
			var hit:=w.flash[i]>.035
			if hit and (shown>77 or w.cast>=0.) and i%6!=0:
				hit=false
				col=Color(1.46,1.16,.91)
			if w.cast>=0 and w.cast<1.27 and w.flash[i]<=.035:
				col*=Color(.68,.68,.72)
			var u:=(typ*2+int(hit))*.125
			var u0:=u+(.1245 if flip else .0005)
			var u1:=u+(.0005 if flip else .1245)
			var x0:=p.x-h*.5
			var y0:=p.y-h*.95
			m_vtx[n]=Vector2(x0,y0)
			m_vtx[n+1]=Vector2(x0+h,y0)
			m_vtx[n+2]=Vector2(x0+h,y0+h)
			m_vtx[n+3]=Vector2(x0,y0+h)
			m_uv[n]=Vector2(u0,.002)
			m_uv[n+1]=Vector2(u1,.002)
			m_uv[n+2]=Vector2(u1,.498)
			m_uv[n+3]=Vector2(u0,.498)
			m_col[n]=col
			m_col[n+1]=col
			m_col[n+2]=col
			m_col[n+3]=col
			n+=4
			i=next_id[i]
	if shown>0:
		RenderingServer.canvas_item_add_triangle_array(get_canvas_item(),m_idx.slice(0,shown*6),m_vtx,m_col,m_uv,no_bones,no_weights,texture.get_rid())
	w.active_count=shown

func general():
	var pose:=1 if w.bmode==1 else 2 if w.bmode==2 else 3 if w.open>.0 else 0
	var angle:=0.
	var p:=w.prev_bp.lerp(w.bp,alpha)
	var h:=164.+w.stage*9.
	var base:=p
	var v:=w.bdir
	if w.bmode==1:
		var k:=1.-w.timer/w.wind
		p-=v*14.*k
		angle=sin(k*PI)*-.18
	elif w.bmode==2: p+=v*sin(PI*(1.-w.timer/.21))*18.
	elif w.bmode==0: p.y-=absf(sin(w.t*8.))*5.
	if w.fall_power>0.:
		var t:=1.-w.fall_power
		var push:=sin(t*PI)*21.*w.fall_power
		if w.bmode!=1: p-=v*push
		angle-=signf(v.x)*push*.018
		p.y-=push*1.65
		if t<.54 and w.bmode!=1: pose=3
	var key:="boss"+str(w.stage*4+pose)
	var col:=Color(1.85,1.69,1.35) if w.bflash>.052 else Color.WHITE
	halo(base,h*.66,Color("030817f5"),.38)
	halo(p+UP*60.,h*.74,Color(1.,.18,.06,.36+.12*w.phase))
	ring(base,h*.4,.42,GOLD if w.open>0 else Color("ff7146"),2)
	icon(key,p+UP*h*.46,Vector2(h*art[key].get_width()/art[key].get_height(),h),col,angle,v.x<0)
	if w.open>0: line_text("破绽",p+UP*(h+23.),24,GOLD)
	elif w.bmode==1: line_text(["横扫","突刺","震地","焚阵"][w.kind],p+UP*(h+15.),20,Color("ffbc7d"))

func danger(over:bool):
	var p:=w.origin
	var r:=w.brange
	var f:=clampf(1.-w.timer/w.wind,0.,1.)
	var v:=w.bdir
	var col:=Color(1.,.1,.04,.14+.14*f)
	var edge:=Color(1.,.29,.15,.85)
	if !over:
		match w.kind:
			0:
				var poly:=PackedVector2Array([p])
				for j in 26: poly.append(p+v.rotated(j*.1184-1.48)*r)
				draw_colored_polygon(poly,col)
			1: stripe(p,w.dest,63.,col)
			2: draw_circle(p,r,col)
			3:
				for q in w.marks: draw_circle(q,r,col)
		return
	match w.kind:
		0:
			ring(p,r,1,edge,3.,v.angle()-1.48,2.96)
			ring(p,r*f,1.,a(edge,.64),4.,v.angle()-1.48,2.96)
			for j in [-1,1]: draw_line(p,p+v.rotated(1.48*j)*r,edge,2.)
		1:
			var a1:=v.orthogonal()*60.
			draw_line(p+a1,w.dest+a1,edge,2.)
			draw_line(p-a1,w.dest-a1,edge,2.)
			draw_line(p.lerp(w.dest,f)-a1,p.lerp(w.dest,f)+a1,GOLD,3.)
		2,3:
			var arr=[p] if w.kind==2 else w.marks
			for q in arr:
				ring(q,r,1,edge,3)
				ring(q,r*f,1,a(GOLD,.77),3)

func hero_sprite(frame:int,p:Vector2,h:float,d:int,c:Color,rot:=0.,marsh:=false):
	draw_set_transform(p,rot,Vector2(d,1))
	var tex:Texture2D=art["act"+str(w.route)]
	if !marsh and w.route<=1: tex=art.zhao if w.route==0 else art.guan
	var cell:=tex.get_width()*.25
	draw_texture_rect_region(tex,Rect2(-h*.5,-h*.98,h,h),Rect2((frame%4)*cell,(frame>>2)*cell,cell,cell),c)
	draw_set_transform(O)

const KATAS=[
	[[2,9,10,11,10,8],[4,8,14,14,4,2],[3,4,5,7,14,4]],
	[[1,2,3,3,4,5],[5,6,7,7,6,5],[8,9,10,11,10,5]],
	[[4,5,6,6,7,4],[8,4,11,11,6,7],[5,9,10,11,6,15]],
	[[4,5,6,6,7,4],[4,9,11,11,7,4],[8,9,10,11,6,8]]
]
const FINISH=[
	[4,5,6,7,13,12,14,11,10,4,0],
	[1,5,8,3,6,10,13,14,14,6,0],
	[9,10,13,6,7,11,5,6,11,7,12],
	[8,9,9,10,10,11,5,6,6,7,12]
]
const SEA=Color("76ffdb")
const GHOST=Color("4ff4c9")
const INFERNO=Color("ff482d")
const FLARE=Color("ffdb81")
func player():
	var p:=w.prev_pos.lerp(w.pos,alpha)
	var index:=0 if w.route<=1 else 12
	var dir:=1 if w.face.x>=0 else -1
	var k:=w.cast
	var rot:=0.
	var h:float=[131.,148.,137.,132.][w.route]
	var jump:=0.
	var moving:=w.motion.length_squared()>.01
	var main_color:=Color(1.19,1.16,1.17)
	var use_run:=false
	var amount:=0.
	halo(p,65,Color("011120"),.32)
	ring(p,43,.4,tint,2.5)
	if w.fly:
		jump=32.+5.*sin(clock*8.)
		for j in 3:
			var trail:=p-w.motion*(95.+28.*j)+UP*(jump+sin(clock*9.+j)*6.)
			beam(p+UP*jump,trail,a(tint,.67),2.8)
		if w.stage==1: icon("blade",p+UP*jump,Vector2(46,145),Color.WHITE,w.motion.angle()+PI*.5)
		else: halo(p+UP*jump,115,a(tint,.8),.45)
	if w.dash>0:
		dir=1 if w.dash_dir.x>=0 else -1
		index=[15,13,13,13][w.route]
		rot=.085*dir
		var dash_time:=clampf(1.-w.dash/.237,0.,1.)
		jump+=sin(PI*dash_time)*14.
		for i in range(3,0,-1):
			hero_sprite(index,p-w.dash_dir*i*28+UP*jump,h,dir,a(tint,.61-i*.15),rot)
		for j in 3:
			var step:=p+UP*(29+j*19.)
			beam(step,step-w.dash_dir*(70.+67.*sin(dash_time*PI+j*.7)),a(tint,.51),1.4)
	elif k>=0 and k<1.26:
		var q:=k+(alpha-1.)*War.DT
		var n:=0
		for gate in [.125,.24,.32,.475,.64,.83,1.02,1.135,1.19,1.24]:
			if q>gate: n+=1
		index=FINISH[w.route][n]
		jump+=[37.,29.,28.,48.][w.route]*sin(PI*smoothstep(.18,1.065,q))
		p.y+=9.*sin(PI*smoothstep(1.,1.29,q))
		dir=-1 if w.cast_dir.x<0 else 1
		if w.route==1:
			p+=w.cast_dir*(sin(PI*smoothstep(.21,.58,q))*25.+sin(PI*smoothstep(.77,1.27,q))*53.)
			amount=.99
		if w.route==2: rot=.07*dir*sin(k*15.)
		if w.route==0: glint(p+Vector2(dir*39,-62.-jump),24.,SEA,k*4.2)
	elif w.flinch>.079:
		index=[3,5,14,14][w.route]
		rot=-.129*dir
		main_color=Color(1.6,.79,.68)
	elif w.swing>0:
		var s:=clampf((w.swing_width-w.swing+(alpha-1.)*War.DT)/w.swing_width,0.,1.)
		var u:=mini(5,int(s*6.))
		index=KATAS[w.route][w.swing_step][u]
		var strike:=smoothstep(.17,.44,s)*(1.-smoothstep(.57,1.,s))
		var reach:float=[11.,w.lunge,w.lunge*.69,5.][w.route]
		var anticipation:=sin(PI*smoothstep(0.,.355,s))
		p+=w.aim*(strike*reach-7.*anticipation)
		p.y+=6.*anticipation
		rot=dir*(strike*.076-anticipation*.066)
		if w.route==1 and w.swing_step==2:
			jump+=sin(PI*smoothstep(.26,.944,s))*22.
			rot-=dir*strike*.085
		if w.route==1 and w.mail>0: amount=clampf(w.mail*3.5,0.,.96)
		if s>.34 and s<.675:
			hero_sprite(index,p-w.aim*22+UP*jump,h,dir,a(tint,.37),rot)
		if w.route==0 and strike>.17:
			glint(p+Vector2(dir*45.,-61.-jump),18.*strike,SEA)
	elif w.fly or (w.route==0 and moving):
		index=6 if w.route==0 else 0 if w.route==1 else 12
		jump+=8.+3.*sin(clock*6.)
		dir=1 if w.motion.x>0 else -1 if w.motion.x<0 else dir
		if w.route==0 and !w.fly: halo(p,60.,a(SEA,.45),.24)
	elif moving:
		index=int((w.t+alpha*War.DT)*13.8)%4
		use_run=true
		dir=1 if w.motion.x>0 else -1 if w.motion.x<0 else dir
		jump+=absf(sin(w.t*21.67))*4.
	elif w.evade>w.dodge_cd-.33:
		index=[3,8,15,15][w.route]
	else:
		jump+=sin(clock*3.7)*2.
		rot=sin(clock*2.25)*.019
	p+=UP*jump
	halo(p+UP*58.,h*.93,Color(.01,.014,.03,.88))
	halo(p+UP*58.,93.,a(tint,.48))
	if w.route==1 and w.mail>.01: amount=maxf(amount,minf(.9,w.mail*3.))
	hero_sprite(index,p,h,dir,main_color,rot,use_run)
	scales.visible=w.route==1 and amount>.005 and !use_run and !low
	if scales.visible:
		scales.frame=index
		scales.position=p+Vector2(0,-.48*h).rotated(rot)
		scales.scale=Vector2(dir,1.)*h/(scales.texture.get_width()*.25)
		scales.rotation=rot
		scales.material.set_shader_parameter("charge",amount)
		scales.material.set_shader_parameter("sweep",clock)
	elif w.route==1 and amount>.01:
		hero_sprite(index,p,h,dir,Color(2.8,1.91,.45,amount*.52),rot,use_run)
	if w.guard>.1 or w.dash>0:
		ring(p+UP*58,61,1.05,Color("fff5acbc"),1.8)
	if w.route==0 and (k<0 or k>1.19):
		var remain:=5-w.blades.size()
		for j in maxi(0,remain):
			var b:float=-.53+j*.254+.08*sin(3.*clock+j*.4)
			var q:=p+Vector2(-dir*(68.-absf(b)*43),-69.-b*102.)
			var n:=Vector2(dir*.38,-1.).rotated(b*dir).normalized()
			blade_tip(q+n*22.,n,44.,.87)
		if w.flight_cd<=0:
			var pt:=p+Vector2(dir*69.,-27.+sin(clock*5.)*7.)
			blade_tip(pt+UP*54,UP.rotated(.19*dir),72.,1.)
	if w.route==3 and k<0:
		for j in 3:
			var b:=clock*2.65+TAU*j/3.
			var q:=p+Vector2(76*cos(b),-49+sin(b)*26)
			halo(q,21.,a(GHOST,.82))
			icon("soul",q,Vector2.ONE*39,a(Color.WHITE,.87),sin(b)*.26,dir<0)
	var pin:=p+UP*(h+8.)
	draw_colored_polygon(PackedVector2Array([pin,pin+Vector2(-7,-9),pin+Vector2(7,-9)]),GOLD)

func blade_tip(tip:Vector2,v:Vector2,len1:float,opacity:float):
	var p:=tip-v*len1*.47
	if !low: icon("halo",p,Vector2(len1*1.68,len1*.53),a(SEA,.67*opacity),v.angle())
	icon("blade",p,Vector2(len1*.34,len1),Color(.86,1.36,1.17,opacity),v.angle()+PI*.5)

func swords():
	for b in w.blades:
		if b.age<0: continue
		var tip:Vector2=b.prev.lerp(b.pos,alpha)+UP*38.
		var prev:Vector2=tip
		for j in range(1,b.path.size()):
			var pt:Vector2=b.path[b.path.size()-1-j]+UP*38.
			var s:=1.-float(j)*.2
			draw_line(prev,pt,a(SEA,s*.54),12.*s)
			draw_line(prev,pt,a(IVORY,s),3.*s)
			prev=pt
		blade_tip(tip,b.tip,81. if b.strong else 67.,1.)
		glint(tip,14.,SEA,b.tip.angle())

func chain_line(p:Vector2,q:Vector2,amount:float):
	if amount<=.01: return
	var v:=q-p
	draw_line(p,q,a(Color("040d19"),amount),7.5)
	draw_line(p,q,a(GHOST,amount),2.2)
	if low: return
	var n:=mini(16,ceili(v.length()/15.))
	for j in n:
		var start:=p+v*float(j)/n
		draw_line(start,start+v*(.55/n),a(IVORY,amount),3.8)

func shade_knight(p:Vector2,dir:float,leap:float,opacity:float,siz:=122.):
	var base:=p+Vector2(dir*leap*35,-sin(PI*leap)*20.)
	halo(p,siz*.63,a(GHOST,.54*opacity),.33)
	icon("wight",base+UP*siz*.49,Vector2.ONE*siz,Color(.91,1.32,1.15,opacity),-dir*.17*leap,dir<0)

func effect(e:Array,f:float):
	var tag:String=e[0]
	var p:Vector2=e[1]
	var v:Vector2=e[2]
	var x:float=e[3]
	var y:float=e[4]
	var q:=1.-f
	var out:=1.-q*q*q
	var angle:=v.angle()
	match tag:
		"hit","crit":
			var col=GOLD if y>1 else tint
			if tag=="crit":
				if f<.41: glint(p,46.*(1.-f*2.),col,angle+.33)
				line_text(str(roundi(x)),p+Vector2(37.+cos(x)*18,-74.*out),31 if y>1 else 23,a(IVORY,q),0,3)
			else:
				glint(p,(17. if low else 26.)*q,col,angle+.42)
				if !low:
					for n in 4:
						var normal:=v.normalized().rotated(n*.61-1.)
						var head:=p+normal*(14.+f*48.)
						draw_line(head,head-normal*15.,a(col,q),q*2.1)
		"fall":
			var h:float=MOB_H[int(x)]
			var step:=v.normalized()*(217 if y>=3 else 146 if w.route==1 and y>=2 else 87 if w.route==1 else 57)
			var land:=p+step*out
			var force:=113. if y>=3 else 82. if w.route==1 and y>1 else 32.
			var height:=sin(clampf(f*1.28,0.,1.)*PI)*force+sin(smoothstep(.79,1.,f)*PI)*11.
			if f>.77 and !low: halo(land,34.+f*29.,a(GOLD,q),.23)
			if !low: halo(land,31,a(Color.BLACK,q),.31)
			draw_set_transform(land+UP*(height+26.),f*signf(v.x)*2.18)
			draw_texture_rect_region(art.minions,Rect2(-h*.5,-h*.5,h,h),Rect2(x*256.,0,128,128),a(Color.WHITE,q))
			draw_set_transform(O)
		"strike":
			var life:=minf(q*2.5,1.)
			var strong:=y>=2
			var l:=x*out
			match w.route:
				0:
					glint(p+v*35.,30*q,SEA,angle+.27)
				1:
					var fist:=p+v*(53.+out*47.)+UP*(9.+(out*37. if strong else 0.))
					icon("halo",fist,Vector2(137,64),a(FLARE,life),angle)
					brush_arc(fist-v*53.,angle-(.31 if strong else .0),59.+out*38.,2.35,26.,a(FLARE,q))
					if strong:
						ring(p+Vector2.DOWN*39,x*out,.64,a(GOLD,life),9.*q)
						for j in 5:
							var b:=p+Vector2.DOWN*36.
							var end:=b+Vector2.from_angle(j*2.399)*out*151.*Vector2(1.,.59)
							bolt(b,end,float(j),a(GOLD,q))
					for j in 4:
						var d:=v.rotated((j-1.5)*.18)
						beam(p+d*l*.38,p+d*l,a(GOLD,q),2.8)
				2:
					var sign1:=1. if w.striker%2==0 else -1.
					var claw:=p+v*(44.+out*x*.41)+UP*19.
					if strong: icon("claw",claw,Vector2.ONE*196.,a(Color.WHITE,life),angle+(out-.5)*.64)
					for j in 3:
						brush_arc(p+v.orthogonal()*(j-1)*16.,angle+sign1*(out-.54),70.+out*x*.62-j*8.,2.35,19.,a(tint,life),.72)
					if strong: ring(p,x*out,.76,a(tint,q),7.*q)
				3: ring(p,47.*out,.61,a(GHOST,q),3.)
		"call":
			var u:=smoothstep(0.,.395,f)
			var side:=v.orthogonal()
			var s:=p+UP*42.
			var fade:=smoothstep(.0,.18,f)*(1.-smoothstep(.55,1.,f))
			if y>=2.:
				for j in [-1.,1.]:
					shade_knight(p+Vector2(j*107.,j*12.),-j,u,fade)
					chain_line(p+Vector2(j*66.,-58.),s,fade)
			else:
				var pt:Vector2=p.lerp(w.pos,1.-u)+side*36.*sin(u*PI)+UP*(54.+38.*sin(PI*u))
				halo(pt,48.,a(GHOST,fade))
				icon("soul",pt,Vector2.ONE*84.,a(Color.WHITE,fade),v.angle())
		"soulstrike":
			ring(p,124.*out,.57,a(GHOST,q),3.8)
			glint(p+UP*44,37.*q,GHOST,f)
		"contact":
			if y<2 and w.route!=1: return
			var col:=GOLD if w.route==1 else tint
			var radius:float=101. if y>=2 else 61.
			glint(p,radius*.77*q,col,angle+.34)
			icon("halo",p,Vector2(radius*2.5,19.)*q,a(IVORY,q),angle)
			if w.route==1:
				ring(p,13.+out*radius*.8,.73,a(FLARE,q),4.)
				for j in (5 if low else 11):
					var drift:=v.rotated(sin(j*14.)*1.31)
					var pt:=p+drift*radius*(1.+sin(j*7.)*.38)*out
					draw_line(pt-drift*q*26,pt,a(IVORY,q),q*3.5)
		"block","intercept","shatter":
			var col:=GOLD if tag!="intercept" else SEA
			p+=UP*(26. if tag=="intercept" else 70. if tag=="shatter" else 0.)
			if tag=="intercept": blade_tip(p+v.orthogonal()*38.,v.orthogonal(),94.,q)
			if tag=="block": p+=v*38.
			glint(p,91.*q,col,.7)
			ring(p,91.*out,1.,a(col,q),4.*q)
			line_text("护剑" if tag=="intercept" else "格挡" if tag=="block" else "破势",p+UP*(54.+38.*out),25,a(col,1.-f*f))
		"dash","flight","parry","wound","arrival":
			var col:=Color("ff452b") if tag=="wound" or tag=="arrival" else GOLD if tag=="parry" else tint
			ring(p,33.+out*(170. if tag=="arrival" else 84.),.61,a(col,q),4.*q)
			if tag=="parry": glint(p+UP*39.,82.*q,IVORY,.55)
		"relic":
			for i in 12:
				var b:=Vector2.from_angle(i*TAU/12.+f*2.)
				if x<2: icon("blade",p+b*out*240.,Vector2(33,112),a(GOLD,q),b.angle()+PI*.5)
				else: glint(p+b*(118.+78.*cos(f*6.)),14.,GOLD)
		"smash":
			var red:=Color("ff7042")
			match int(x):
				0: brush_arc(p,angle,y*(.65+.35*out),2.96,77,a(red,q))
				1:
					beam(p,e[5],a(red,q),24.)
					beam(p,e[5],a(GOLD,q),6.)
				2: ring(p,y*out,1.,a(red,q),21.*q)
				3:
					for b in e[6]:
						ring(b,y*out,1.,a(red,q),13.*q)
						bolt(b+UP*360.,b,f*7.,a(red,q))
		"victory","burst":
			var col:=tint if tag=="burst" else GOLD
			for i in (18 if low else 58):
				var u:=Vector2.from_angle(i*2.399)
				var r:=(.8+.32*sin(i*47.1))*(673 if tag=="burst" else 480)
				var b:=p+Vector2(u.x,u.y*.77)*r*out+UP*(62.-93*f*f)
				draw_line(b-u*(48*q+4),b,a(IVORY if i%3 else col,q),q*3.+.25)
			for j in 3: ring(p,552*out-j*17,.77,a(col,q),6.*q)
			if tag=="victory": glint(p,134.*q,IVORY)

func projection(p:Vector2,r:float,k:float,angle:float,key:String,col:Color):
	if r<1: return
	draw_set_transform(p,0,Vector2(1,k))
	var tex:Texture2D=art[key]
	var basis:=Transform2D(angle,O)
	basis.x.y*=k
	basis.y.y*=k
	basis.origin=p
	draw_set_transform_matrix(basis)
	draw_texture_rect(tex,Rect2(-r,-r,2*r,2*r),false,col)
	draw_set_transform(O)

func big_art(t:float,front:bool):
	var p:=w.focus
	var pivot:=p+UP*48
	var lift:=smoothstep(.05,.4,t)
	var close:=smoothstep(.71,1.07,t)
	var out:=1.-pow(1.-smoothstep(1.04,1.65,t),2.)
	var q:=1.-smoothstep(1.04,1.65,t)
	var expand:=smoothstep(.0,.40,t)
	var reach:=417.*expand*(1.-.94*close)
	var c:=GHOST if w.route==3 else tint
	var pre:=smoothstep(0.,.23,t)*(1.-smoothstep(.93,1.08,t))
	var sign1:float=-1. if w.cast_dir.x<0. else 1.
	if !front:
		if pre>0:
			projection(p,417.*expand,.74,t*.84,"seal" if w.route!=3 else "vfx3",a(c,pre*.45 if w.route==3 else pre*.76))
			ring(p,417.*expand,.74,a(c,pre*.88),2.6)
			ring(p,410.*expand,.74,a(IVORY,pre*.55),1.5)
			halo(p,reach,a(c,pre*.26),.78)
		if t>=1.04:
			halo(pivot,475*q,a(c,.59*q))
			projection(p,84+482*out,.73,t*2.,"seal",a(c,q*.65))
		if w.route==1:
			icon("vfx1",p+UP*53,Vector2.ONE*(83+lift*386+out*388),a(Color(1.35,.91,.59),q*expand*.72),-t*3.)
			for j in 4:
				var u:=Vector2.from_angle(j*1.57+t*3.42)
				var pt:=p+u*Vector2(reach,reach*.6)
				icon("halo",pt,Vector2(45.,196.),a(GOLD,pre*.58))
			if t<1.14:
				var frame:=3 if t<.55 else 10 if t<.84 else 14
				hero_sprite(frame,p+UP*21.-w.cast_dir*36.,327.+79.*lift,int(sign1),a(Color(2.43,1.76,.48),pre*.62))
		if w.route==2:
			var swell:=smoothstep(0.,.29,t)-smoothstep(.32,.52,t)+smoothstep(.61,.99,t)
			var h:=202.+swell*242.+out*109.
			var pt:=w.pos+Vector2(-sign1*(49.+swell*62.),-60.-84.*swell)
			halo(pt,h*.7,a(INFERNO,q*.58))
		return
	match w.route:
		0:
			# Three waves of 24 swords contract separately. Rendered counts
			# scale with quality while the hit windows remain unchanged.
			var n:=8 if render_factor<.55 else 12 if low else 24
			for line in 3:
				var tight:=smoothstep(.40+.205*line,.72+.176*line,t)
				var amount:=smoothstep(line*.085,.30+line*.1,t)*(1.-smoothstep(1.13,1.53,t))
				var dist:float=(238.+line*82.)*expand*(1.-tight*.89)+out*(282.+line*112.)
				var h:float=(64.+line*37.)*(1.-tight)*lift
				var root:=p+UP*h
				if amount<.01: continue
				ring(root,dist,.68,a(GOLD if line==2 else SEA,.62*amount),1.8)
				for j in n:
					var u:=Vector2.from_angle(j*TAU/n+(t*1.6+tight*.71)*(1 if line%2 else -1)+line*.3)
					var pt:=root+Vector2(u.x,u.y*.68)*dist
					var d:=Vector2(-u.x,.48-u.y*.63).normalized()
					var len1:=59.+13.*line
					if t<1.04:
						if j%4==0: draw_line(pt,pivot,a(GOLD,.51*amount),1.6)
					else: d=u
					icon("blade",pt,Vector2(.34,1.)*len1,a(Color(1.,1.45,1.14),amount),d.angle()+PI*.5)
			for j in (2 if low else 5):
				var k:=t-.61-.067*j
				if k<0 or k>.44: continue
				var aim1:=pivot+Vector2.from_angle(2.39*j)*(24.+49.*(j%3))
				bolt(aim1+Vector2((j-2)*82,-343.),aim1,floor(k*24)+j,a(GOLD,sin(k*PI/.44)))
				glint(aim1,57.*sin(k*PI/.44),GOLD,k*5)
		1:
			for j in 3:
				var k:=clampf((t-[.39,.746,1.034][j])/.39,0.,1.)
				if k<=0 or k>=1: continue
				var r:=84.+(302.+42.*j)*(1.-pow(1.-k,3.))
				ring(p,r,.746,a(GOLD,1.-k),8.*(1.-k))
				if j==2:
					for i in (6 if low else 10):
						var end:=p+Vector2.from_angle(i*2.39)*Vector2(r,r*.71)
						bolt(p,end,i,a(FLARE,1.-k))
						halo(end,57.,a(GOLD,1.-k),.31)
			if t>.87 and t<1.32:
				var strike:=smoothstep(.85,1.05,t)
				var fist:=pivot+w.cast_dir*(90.+131.*strike)
				icon("halo",fist,Vector2(418.,83.),a(GOLD,q),w.cast_dir.angle())
				glint(fist,95.*q,GOLD,.21)
		2:
			for j in 3:
				var age:float=t-[.405,.76,1.037][j]
				if age<-.208 or age>.341: continue
				var amount:=smoothstep(-.205,-.035,age)*(1.-smoothstep(.03,.34,age))
				var u:=smoothstep(-.176,.013,age)
				var d:=w.cast_dir.rotated([.33,-.3,.07][j])
				var h:=212. if j!=2 else 352.
				var pt:=w.pos+UP*70.+d*(h*(.61*u-.18))
				icon("claw",pt,Vector2.ONE*h,Color(1.23,1.21,1.26,amount),d.angle()+.14*(u-.5))
				for i in 3:
					var dir:=d.angle()+(1. if j!=1 else -1.)*(u-.77)*1.75
					brush_arc(w.pos+UP*41.+d.orthogonal()*(i-1)*25.,dir,(.35+u*.59)*h-i*9.,2.7,24.,a(INFERNO,amount),.72)
			if !low:
				for i in 12:
					var v:=Vector2.from_angle(i*TAU/12+t*2.7)
					var tip:=pivot+v*Vector2(reach,reach*.61)
					draw_line(tip,tip+v.orthogonal()*83.,a(tint,pre),3.6)
		3:
			for j in [-1.,1.]:
				var u:=t-(.08 if j==1 else 0.)
				var s:=smoothstep(.12,.42,u)-smoothstep(.46,.62,u)+smoothstep(.63,.79,u)
				var pt:=p+Vector2(j*(256.-123.*s),j*14.-8.)
				var amount:=smoothstep(.03,.32,u)*(1.-smoothstep(.97,1.32,u))
				shade_knight(pt,-j,s,amount,185.)
				chain_line(pt+Vector2(-j*61.,-96.),pivot+Vector2(0.,-19.*j),amount)
				if s>.74: brush_arc(pt+UP*77.,PI if j>0 else 0.,82.,2.92,14.,a(GHOST,amount))
			for j in 3:
				var v:=Vector2.from_angle(j*TAU/3+t*4.2)
				var spot:=pivot+v*Vector2(reach*.77,reach*.47)+UP*29.
				halo(spot,77.,a(GHOST,pre*.81))
				icon("soul",spot,Vector2.ONE*111.,a(Color.WHITE,pre),v.angle()+1.34)
			for i in (6 if low else 12):
				var amt:=smoothstep(.51,.95,t)*q
				var v:=Vector2.from_angle(i*2.399)
				var h:=amt*(86.+sin(i*36.7+t*9.)*48.+147.*out)
				var base:=p+v*Vector2(254.,146.)*(.42+.58*absf(cos(i*3.7)))
				icon("halo",base+UP*h*.5,Vector2(66.,h*2.1),a(GHOST,amt))
				icon("halo",base+UP*h*.34,Vector2(17.,h),a(IVORY,amt))
	var bright:=smoothstep(.82,1.04,t)*(1.-smoothstep(1.04,1.29,t))
	if bright>0:
		halo(pivot,166.*bright,a(c,bright))
		glint(pivot,127.*bright,IVORY,t*3.)
		icon("halo",pivot,Vector2(907.,22.)*bright,a(IVORY,bright))
