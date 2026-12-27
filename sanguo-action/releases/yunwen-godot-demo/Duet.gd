extends Node2D
const HAZE=preload("res://art/halo.png")
const GLINT=preload("res://art/spark.png")
const SEAL=preload("res://art/seal.png")
const FONT=preload("res://art/song.otf")
const LIGHT=Color("fffcda")
const GOLD=Color("eb9b29")
const CYAN=Color("4ddecd")
const SKY=Color("137f84")
const DARK=Color("053847")
const SIZ=Vector2(1600,900)
const MID=SIZ*0.5
const O=Vector2.ZERO
const R=Vector2.RIGHT
const D=Vector2.DOWN
const LANDS=[preload("res://art/land0.png"),preload("res://art/land1.png"),preload("res://art/land2.png")]
const PAIR=preload("res://art/pair.png")
const BLUEGREEN=Color("157775")
const INDIGO=Color("453460")
const COAL=Color("182623")
const VERMILION=Color("bc3929")
const PAPER=Color("fffaf1")
const AO=Color("b4751d")
const OPENING=3.5
const SECOND=10.50
const ENDGAME=25.50
const END=45.5
var chapter=0
var clean=false
var lightmap=false
var mtime=0.
var focus_pt=Vector2.ZERO
var quake=Vector2.ZERO
var cam_lens=1.0
var bright=0.
var take=0
var rate=48.
var start_at=0.
var dry=false
var chapter_time=0.
var pict=0
const RED=Color("ff542a")
const HI=Color("ffeab6")
const INK=Color("1b120f")
const CAST=[1.21,3.42,5.47,7.94,10.10,12.69]
const PUNCH=[.83,1.47,2.28,3.49,4.15,5.13,6.28,9.28,9.87,10.61,13.43]
const POW=[.69,.74,1.21,.87,.71,1.10,1.48,.88,.99,1.32,1.86]
const GUARD=[2.96,8.42,12.10]
const PFR=[5,6,7,6,5,14,7,5,6,13,7]
const GU=[[0,326,555],[.51,479,543],[.70,479,543],[.83,526,539],[1.14,526,539],[1.31,556,543],[1.47,609,539],[1.75,609,539],[2.01,589,545],[2.28,710,539],[2.55,710,539],[2.88,685,587],[2.96,685,587],[3.18,650,587],[3.31,654,587],[3.49,727,586],[3.74,727,586],[4.01,748,559],[4.15,799,545],[4.53,799,545],[4.80,780,540],[5.13,942,492],[5.43,947,492],[5.67,930,515],[5.94,925,515],[6.28,1046,515],[6.66,1046,515],[7.55,562,564],[7.9,535,562],[8.42,536,562],[8.77,435,562],[9.08,435,562],[9.28,493,562],[9.59,493,562],[9.87,599,562],[10.10,599,562],[10.35,640,560],[10.61,738,560],[10.91,738,560],[11.52,635,563],[12.10,635,563],[12.48,454,563],[12.86,455,564],[13.16,442,565],[13.43,640,564],[13.71,640,564],[14.23,690,560],[15,690,560]]
const ZY=[[0,445,579],[.61,502,540],[1.87,502,540],[2.30,512,552],[2.96,675,616],[3.84,675,616],[4.63,866,483],[5.91,866,483],[6.28,918,467],[7.37,515,566],[8.68,515,566],[9.20,374,550],[10.03,481,574],[10.54,481,574],[11.19,697,554],[11.96,392,647],[12.39,435,609],[13.6,435,609],[14.65,629,546],[15,629,546]]
const BZ=[[0,1194,558],[7.35,1194,558],[8.31,1112,561],[8.48,1147,561],[8.85,1147,561],[9.10,538,556],[9.29,538,556],[9.83,827,566],[10.49,827,566],[10.86,946,562],[11.28,946,562],[11.85,729,599],[12.21,729,599],[12.97,853,581],[13.30,885,581],[13.53,885,581],[14.23,1282,555],[14.53,1302,555]]
const BG=[[0,1174,557],[7.45,1174,557],[7.97,1070,560],[8.13,1078,560],[8.42,713,560],[8.76,610,560],[9.28,632,560],[9.58,731,560],[9.87,736,560],[10.16,850,560],[10.61,841,560],[10.76,841,560],[11.27,1180,559],[11.50,1180,559],[11.80,1091,559],[12.10,798,561],[12.48,619,561],[12.68,619,561],[13.20,789,562],[13.62,789,562],[14.23,1292,556],[14.55,1316,556]]
var zoom=1.0
var post:ColorRect
var post_priority=-1.0
var t=0.0
var tick=0
var clock=0.0
var capture=false
var frames=[]
var art={}
var fist=false
var boss=O
var feet=O
var player=O
var bh=0.0
var lift=0.0
var hits=[]
var mobs=[]
var hp=1.0
var delayed=1.0
var combo=0
var last=-5.0
var down=0
var bs=[]
var scenery=Sprite2D.new()
var court=preload("res://Court.gd").new()
var live_view=false
var music:AudioStreamPlayer
func _ready():
	add_child(scenery)
	add_child(court)
	init_souls()
	scenery.z_index=-2
	court.z_index=-1
	texture_filter=CanvasItem.TEXTURE_FILTER_LINEAR
	for c in ["b","g","m","z"]:
		art[c]=[]
		for i in (12 if c=="b" else 16):
			art[c].append(load("res://art/%s%d.png"%[c,i]) if c!="b" or i>=4 else null)
	var args=OS.get_cmdline_user_args()
	capture=args.has("frames")
	clean=args.has("clean")
	dry=args.has("dry")
	live_view=not capture and not args.has("video")
	if live_view and AudioServer.get_driver_name()!="Dummy":
		music=AudioStreamPlayer.new()
		add_child(music)
		music.stream=preload("res://score.wav")
		music.volume_db=-1.8
		music.play()
		music.finished.connect(music.play)
	if args.has("ultra"):
		get_window().content_scale_factor=1.
		get_window().size=Vector2i(3840,2160)
	if args.has("still"):rate=30.
	if args.has("part"):start_at=float(args[1])
	for a in OS.get_cmdline_user_args():
		if a.is_valid_float():frames.append(float(a))
	var layer=CanvasLayer.new()
	add_child(layer)
	post=ColorRect.new()
	layer.add_child(post)
	post.size=SIZ
	post.material=ShaderMaterial.new()
	post.material.shader=preload("res://impact.gdshader")

func _exit_tree():
	if is_instance_valid(music):
		music.stop()
		music.stream=null
		AudioServer.lock()
		AudioServer.unlock()
func _process(_dt):
	if capture and tick>0 and not dry:
		var fname="res://../testing/s%02d.png"%(tick-1)
		if OS.get_cmdline_user_args().has("fast"):
			get_viewport().get_texture().get_image().save_jpg(ProjectSettings.globalize_path(fname.replace(".png",".jpg")),.947)
		else:get_viewport().get_texture().get_image().save_png(ProjectSettings.globalize_path(fname))
	if not live_view and (tick>=roundi(END*rate) or (capture and tick>=frames.size())):
		get_tree().quit()
		return
	clock=frames[tick] if capture else tick/rate+start_at
	if live_view:
		if is_instance_valid(music):clock=fposmod(music.get_playback_position()+AudioServer.get_time_since_last_mix(),END)
		else:clock=fposmod(Time.get_ticks_msec()*.001,END)
	chapter=0 if clock<OPENING else (1 if clock<SECOND else (2 if clock<ENDGAME else 3))
	chapter_time=clock-[0.0,OPENING,SECOND,ENDGAME][chapter]
	fist=chapter==2
	t=chapter_time
	tick+=1
	queue_redraw()
func sat(x): return clampf(x,0,1)
func st(a,b,x): return smoothstep(float(a),float(b),float(x))
func gate(a,b,c,d,x): return st(a,b,x)*(1.0-st(c,d,x))
func fast_out(x): return 1.0-pow(1.0-sat(x),3)
func frac(x): return fposmod(sin(float(x)*73.1765+263.0)*7349.612,1.0)
func ink(c,a): return Color(c,sat(a))
func pol(r,angle): return Vector2.from_angle(angle)*r
func oval(r,angle,ys): return pol(r,angle)*Vector2(1.0,ys)
func quad(a,b,c,u): return a.lerp(b,u).lerp(b.lerp(c,u),u)
func shift(p=O,ang=0.0,scl=Vector2.ONE): draw_set_transform(p,ang,scl)
func pic(tex,p,w,h,col,ang=0.0):
	if col.a<=0.003 or minf(w,h)<0.5:return
	shift(p,ang)
	draw_texture_rect(tex,Rect2(-w*.5,-h*.5,w,h),false,col)
	shift()
func glow(p,w,h,c,a=1.0,ang=0.0):
	pic(HAZE,p,w,h,ink(c,a),ang)
func star(p,sz,c,a=1.0,ang=0.0,ratio=1.0):
	pic(GLINT,p,sz*ratio,sz,ink(c,a),ang)
func ring(p,r,ys,c,w=1.0,rot=0.0,start=0.0,len=TAU):
	if r<1 or c.a<.005:return
	shift(p,rot,Vector2(1.0,ys))
	draw_arc(O,r,start,start+len,60,c,w,true)
	shift()
func disc(p,r,ys,c,rot=0.0):
	shift(p,rot,Vector2(1,ys))
	draw_circle(O,r,c,true,-1,true)
	shift()
func wheel(p,width,ys,a,ang):
	if a<=.005:return
	var tr=Transform2D(ang,O)
	tr.x.y*=ys
	tr.y.y*=ys
	tr.origin=p
	draw_set_transform_matrix(tr)
	var rect=Rect2(-width*.5,-width*.5,width,width)
	draw_texture_rect(SEAL,rect,false,Color(1.35,1.58,1.6,a))
	shift()
func shadow(p,size,height=0.0):
	if size<=5:return
	var a=1.0-sat(height/280.0)*.74
	var umbra=Color("392c2e") if fist else Color("163b38")
	glow(p+Vector2(.44,-.19)*size,size*2.6,size*.85,umbra,.27*a,-.31)
	disc(p+Vector2(.29,-.12)*size,size*.68,.237,ink(umbra,a*.11),-.26)
	glow(p,size*1.85,size*.47,umbra,.54*a)
func impact(focus,age,strength,tear=0.0,ice=false):
	if age<0 or age>.48: return
	var prio=strength*(1.0-age/.48)
	if prio<post_priority:return
	post_priority=prio
	post.material.set_shader_parameter("origin",focus*zoom+position)
	post.material.set_shader_parameter("t",age)
	post.material.set_shader_parameter("force",strength)
	post.material.set_shader_parameter("tear",tear)
	post.material.set_shader_parameter("cool",ice)

func dust(p,age,size,signx=1.0):
	if age<0 or age>.77:return
	for i in range(9):
		var f=sat((age-frac(i+.59)*.093)/(.36+frac(i+2.3)*.31))
		if f<=0.0 or f>=1.0:continue
		var q=p+Vector2(signx*(frac(i+2.31)-.23)*141.0*fast_out(f),-(9.+frac(i)*55.)*f)*size
		var w=(15.+frac(i+.2)*79.)*size
		glow(q,w*(1+f),w*.71,Color("ffdda0"),1.-f)
		glow(q+D*7,w,w*.26,Color("784732"),.54*(1.-f))
	for i in range(15):
		var f=age/(.22+.38*frac(i+.81))
		if f>=1:continue
		else:
			var q=p+Vector2(signx*(frac(i+.44)-.49)*f*239.0,-(27.+frac(i)*48.)*4.*f*(1.-f))*size
			var w=1.+frac(i*.13)*4.*size
			disc(q,w,.53,ink(Color("4e3428"),1.-f),i+f*11.)
			disc(q-D*.98,w*.75,.33,ink(Color("f1cb81"),1.-f),i+f*11.)
func fissure(p,age,radius):
	if age<0:return
	var fade=1.0-st(.02,.57,age)
	for i in range(12):
		var p0=p
		for j in range(6):
			var a=TAU*i/12.0+frac(i*6+j)*.4
			var p1=p+oval(radius*(j+1)*(.089+.092*frac(i+2.12))*fast_out(age/.15),a,.326)
			var w=radius/185.*(5.0-.71*j)
			draw_line(p0+D,p1+D,Color(.96,.79,.41,.61),w+1,true)
			draw_line(p0,p1,Color(.14,.077,.046,.84),w,true)
			if fade>.0:draw_line(p0,p1,ink(GOLD,fade),w*.8,true)
			p0=p1
func arc_flash(p,age,r,ys,c,rot=0.0):
	if age<0 or age>.47:return
	var u=age/.47
	for i in range(6):
		var n=TAU*i/6.+u*.42+frac(i)*.18
		ring(p,r*(.14+.94*fast_out(u)),ys,ink(c,(1.-u)*.81),(.75+4.7*pow(1.-u,3)),rot,n,.45+frac(i)*.43)
	ring(p,r*(.14+.82*fast_out(u)),ys,ink(c,(1.-u)*.59),1.65,rot)
func spray(p,age,power,ang=0.0,ice=false):
	if age<-.0001 or age>.57:return
	var tone=SKY if ice else GOLD
	var hot=Color("bcfffb") if ice else Color("fff3a2")
	var u=maxf(0,age)
	var flash=pow(1.-sat(u/.18),2.)
	if flash>.002:
		glow(p,182*power,172*power,tone,.91*flash)
		glow(p,245*power,39*power,hot,flash,ang)
		star(p,116*power,hot,flash,ang+.4,1.4)
		star(p,98*power,Color.WHITE,flash,ang-.2,1.23)
		disc(p,10.*power*flash,.68,ink(Color.WHITE,flash),ang)
	for i in range(int(21*power)):
		var q=u/(.161+.341*frac(float(i)+.14))
		if q>=1.0:continue
		var f=1.0-pow(1.0-q,1.75)
		var ray=ang+(frac(i+3.1)-.5)*(6.28 if i%2==0 else 2.01)
		var v=pol((36.+99.*frac(i+2.57))*power,ray)
		var end=p+v*(f+.074)+D*33*q*q
		var begin=end-v*(.22*pow(1.0-q,2.0)+.022)
		draw_line(begin,end,ink(tone,.78*(1.-q)),(2.5+frac(i)*4.25)*power*(1.-q),true)
		draw_line(begin,end,ink(hot,1.-q),(1.+frac(i)*1.71)*power,true)
		if i%5==0:star(end,22.*power*(1.-q),LIGHT,1.-q,ray)
	if u<.16:
		var k=1.-u/.16
		ring(p,(12.+69.*(1.-k))*power,.41,ink(hot,.86*k),3.5*power*k,ang+1.571)
func thunder(a,b,seed,col,fade):
	if fade<=.004:return
	var n=clampi(int(a.distance_to(b)/11),5,48)
	var last=a
	for j in range(1,n+1):
		var f=j/float(n)
		var q=a.lerp(b,f)+Vector2(frac(j+seed)*20.-10.,frac(j+.71+seed)*16-8.)*sin(f*PI)
		draw_line(last,q,ink(col,fade*.23),8.,true)
		draw_line(last,q,ink(col,fade*.78),3.,true)
		draw_line(last,q,ink(Color.WHITE,fade),1.3,true)
		if j%5==3:draw_line(last,q+pol(24,seed+j),ink(col,fade*.64),1.25,true)
		last=q

func jian(tip,angle,fac,a,charged):
	if a<.004 or fac<.08:return
	var body=tip-pol(49*fac,angle)
	glow(body,220*fac,59*fac,SKY,a*.91,angle)
	glow(body,158*fac,21*fac,CYAN,a,angle)
	shift(tip,angle,Vector2.ONE*fac)
	var trim=Color("fece73")
	var blue=Color("088aa9")
	var hi=Color("ecfff4")
	draw_colored_polygon(PackedVector2Array([Vector2(-85,-5.8),Vector2(-19,-3.65),O,Vector2(-19,3.65),Vector2(-85,5.8)]),ink(DARK,a))
	draw_colored_polygon(PackedVector2Array([Vector2(-83,-4.5),Vector2(-20,-2.9),O,Vector2(-83,1.15)]),ink(hi,a))
	draw_colored_polygon(PackedVector2Array([Vector2(-83,4.77),Vector2(-23,2.95),O,Vector2(-83,0)]),ink(blue,a))
	draw_line(Vector2(-83,3.9),O,ink(CYAN,a),1.8,true)
	draw_line(Vector2(-84,.2),O,ink(Color.WHITE,a),1.2,true)
	draw_line(Vector2(-82,0),Vector2(-107,0),ink(DARK,a),6.,true)
	draw_line(Vector2(-82,0),Vector2(-107,0),ink(trim,a),2.,true)
	for y in [-1,1]:
		draw_polyline(PackedVector2Array([Vector2(-82,0),Vector2(-85,11*y),Vector2(-76,16*y)]),ink(DARK,a),5.,true)
		draw_polyline(PackedVector2Array([Vector2(-82,0),Vector2(-85,11*y),Vector2(-76,16*y)]),ink(trim,a),2.6,true)
	for x in [-82,-107]:
		draw_circle(R*x,5,ink(trim,a))
		draw_circle(R*x,2.64,ink(Color("17fbea"),a))
	shift()
	star(tip,39*fac,LIGHT,a*(.7+.25*sin(18*t)),angle,1.44)
	if charged:star(body-pol(32*fac,angle),61*fac,CYAN,.92*a,-angle)
func shock(at,age,strength):
	if age<-.00001 or age>.47:return
	var u=maxf(0.,age/.47)
	var opacity=pow(1.-u,1.36)
	var width=(.27+fast_out(u)*.78)*130.*strength
	for i in range(9):
		var b=at+Vector2(67.+frac(i)*47.,(frac(i+.37)-.5)*128.)*strength*fast_out(u)
		var axis=(frac(i+.69)-.5)*1.19
		var n=pol((64.+frac(i)*109.)*strength,axis)
		var a=b+n*u
		draw_line(a-n*opacity*.38,a,ink(LIGHT,.65*opacity),1.9*opacity,true)
	arc_flash(at,age,width,.37,Color("ffdf90"),-1.54)
	if u<.6:
		for i in range(4):
			var radius=width*(.93+.072*i)
			ring(at,radius,.451,ink(LIGHT,opacity*.76),1.26+.87*i,PI*.5,2. *i+u,.83+.31*i)
func wake(p,angle,w,a):
	if a<.001:return
	var v=Vector2.from_angle(angle)
	for i in range(15):
		var s=frac(i+2.05)
		var end=p+v.orthogonal()*(s-.5)*39-v*frac(i+1)*9.
		var base=end-v*(.25+frac(i)*.75)*w
		draw_line(base,end,ink(Color("f7d57f"),.66*a),1.6,true)
	glow(p-v*w*.32,w*1.39,34,GOLD,a*.86,angle)
func u(x,a,b):return sat((x-a)/(b-a))
func along(path,q):
	if q>=path[-1][0]:return Vector2(path[-1][1],path[-1][2])
	for i in range(1,path.size()):
		var a=path[i-1]
		var b=path[i]
		if q<=b[0]:return Vector2(a[1],a[2]).lerp(Vector2(b[1],b[2]),st(a[0],b[0],q))
	return O
func jump(x,a,b,h):
	var v=u(x,a,b)
	return v*(1.0-v)*4.0*h
func height_z(x):
	return (99.0+11*sin(4.1*x))*gate(1.98,2.48,14.11,14.68,x)+jump(x,1.96,2.48,44)+120*gate(8.60,8.98,9.30,9.69,x)+jump(x,11.23,12.41,93)
func hero(x):
	return along(GU if fist else ZY,x)-D*(jump(x,4.78,5.57,81) if fist else height_z(x))
func zframe(x):
	if x<.52:return [1,2,3,2][int(x*12)%4]
	if x>=14.14:return 6 if x<14.45 else (5 if x<14.55 else (4 if x<14.81 else 0))
	if x>=1.84 and x<2.70:return 4 if x<2.0 else (5 if x<2.3 else (6 if x<2.51 else 7))
	for k in 3:
		var d=x-CAST[k]
		if d>=-.56 and d<.74:
			if d<-.35:return 14 if k!=5 else 9
			if d<-.045:return 8 if k==0 else (13 if k==5 else 12)
			if d<.105:return 10
			if d<(.65 if k==5 else .45):return 11
			if d<.59:return 12
			return 6
	if x>8.68 and x<9.46:return 6 if x<9.13 else 12
	if x>11.23 and x<12.13:return 6 if x<11.81 else 7
	return 7 if x<6.58 or x>13.61 else 6
func gframe(x):
	for i in 3:
		var a=x-GUARD[i]
		if a>=(-.32 if i==0 else -.58) and a<(.25 if i==0 else .51):
			if a<-.37:return 8
			if a<-.215:return 10
			if a<.175:return 9 if i!=2 else 11
			if a<.36:return 10 if i!=2 else 9
			return 8
	for i in 11:
		var d=x-PUNCH[i]
		if d>=(-.55 if i in [6,10] else -.28) and d<(.55 if i in [6,10] else .34):
			if d<-.37:return 0
			if d<-.146:return 12 if POW[i]>=.9 else 8
			if d<-.033:return 4
			if d<(.247 if POW[i]>1.0 else .143):return PFR[i]
			if d<.266:return 4 if i!=5 else 14
			return 8 if i!=5 else 12
	if x<.55 or (x>6.76 and x<7.52) or (x>11.03 and x<11.54) or (x>4.51 and x<4.80):
		return [1,2,3,2][int(x*12)%4]
	return 0
func bframe():
	if t<7.21:return 1
	if t<7.45:return 2
	if fist:
		if (t>7.82 and t<8.34) or (t>11.37 and t<12.01):return 1
		if (t>=8.34 and t<8.93) or (t>=12.01 and t<12.59):return 2
		if (t>=9.28 and t<9.66) or (t>=9.87 and t<10.22) or (t>=10.61 and t<11.25) or t>=13.43:return 3
		return 0
	if (t>7.94 and t<8.21) or (t>=8.545 and t<9.02) or (t>11.26 and t<11.81) or (t>12.71 and t<12.97):return 1
	if (t>9.02 and t<9.35) or (t>=11.81 and t<12.10):return 2
	if (t>=8.27 and t<8.55) or (t>10.42 and t<10.91) or t>13.02:return 3
	return 0
func body(key,frame,foot,sc,flip=false,lum=1.0,alpha=1.0,ang=0.0,color=Color.WHITE):
	if alpha<=.002:return
	var tex=art[key][frame]
	var d=tex.get_size()
	shift(foot,ang,Vector2(-sc if flip else sc,sc))
	draw_texture_rect(tex,Rect2(Vector2(-.5*d.x,-d.y+3),d),false,Color(color.r*lum,color.g*lum,color.b*lum,alpha))
	shift()
func dtiming(k,i):return CAST[k]+.332+i*(.085 if k==5 else .038)
func spoint(k,i):
	if k<3:
		var anchor=along(ZY,CAST[k])
		var off=[
			[Vector2(360,-163),Vector2(487,-72),Vector2(308,59),Vector2(417,183),Vector2(-293,-142),Vector2(-227,108)],
			[Vector2(418,-222),Vector2(324,-104),Vector2(500,25),Vector2(-335,-183),Vector2(-276,55),Vector2(270,119)],
			[Vector2(358,-147),Vector2(480,-32),Vector2(359,101),Vector2(-466,-62),Vector2(-315,143),Vector2(247,219)]
		][k][i]
		return anchor+off-D*76
	var dest=along(BZ,dtiming(k,i))
	return dest+Vector2(-27+10*i,-[129,169,89,127,101,157][i])
func point_g(k):
	return hero(PUNCH[k])+Vector2([76,80,98,78,77,80,99,77,78,21,98][k],[-127,-119,-87,-117,-125,-139,-91,-128,-118,-171,-90][k])
func addhit(tm,at,power,damage,kind,ind=0):
	if tm>t+.0001:return
	if kind in ["punch","stab","chain"]:
		if tm>last+2.61:combo=0
		last=maxf(last,tm)
		combo+=1
		if tm>7:
			hp-=damage*.0001
			delayed-=damage*.0001*st(tm+.09,tm+.46,t)
	if t-tm<1.15:hits.append([t-tm,at,power,damage,kind,ind])
func unit(k,i,j,src,dst,tm,birth,side,force):
	if t<birth:return
	var age=t-tm
	var seed=frac(k*100+i*10+j+7.5)
	var travel=u(t,birth,tm)
	var p=src.lerp(dst,travel)+D*sin(PI*travel)*38*sin(seed*6)
	var z=absf(sin((t*12.0+seed*7.0)*PI*.5))*7.0
	var frame=[1,2,1,3][int(t*11+seed*7)%4]
	var a=st(birth,birth+.32,t) if birth>.05 else 1.
	if age<0:
		if age>-.14 and fist:frame=3
		if fist and k==3 and j==0 and t>2.57:
			p=p.lerp(Vector2(784,586),st(2.57,2.96,t))+R*59*st(2.96,3.26,t)
			frame=3 if t<3.06 else 5
	else:
		down+=1
		if age>1.15:
			if j>0:addhit(tm,dst-D*75,.54*force,0,"chain",j)
			return
		var tau=maxf(0,age-(.083 if fist else .021))
		var h=(45+seed*70)*(.85 if not fist else (.62+force*.58))
		var air=.27+h*.00167
		var v=Vector2(side*(165+155*force+127*seed),138.0*(frac(seed*32)-.5)+signf(dst.y-feet.y)*59.0)
		if not fist:v*=.70
		p=dst+v*(1.0-pow(1.0-u(tau,0,air+.28),1.82))
		z=jump(tau,0,air,h)+jump(tau,air,air+.165,18)
		var q=tau/air
		frame=4 if age<.054 else (5 if tau<.054 else (8 if q<.31 else (9 if q<.55 else (10 if q<.79 else (11 if q<1.0 else 12)))))
		a=1.0-st(air+.065,air+.36,tau)
		if j>0:addhit(tm,dst-D*75,.54*force,int(110+seed*131) if j%3==1 else 0,"chain",j)
		if tau>=air and tau<air+.38 and j<2:dust(p,tau-air,.52,side)
	if a>.001 and p.x>=-100 and p.x<=1750:
		mobs.append([p,z,frame,.404+.052*seed,side,a,age])
func make_mobs():
	if not fist:
		for k in 3:
			for i in 6:
				var dst=spoint(k,i)+D*76
				var side=1 if dst.x>along(ZY,CAST[k]).x else -1
				var tm=dtiming(k,i)
				addhit(tm,spoint(k,i),.80+frac(k*i)*.26,int(205+146*frac(i+k*6)),"stab",i)
				for j in (2 if i in [1,2,3,5] else 1):
					var bp=dst+Vector2(j*133*side,(-1 if i%2 else 1)*[0,62,-57][j])
					var src=bp+Vector2(side*(499+109*frac(j+i*5)),(bp.y-534)*.53)
					if k>0:src.x=(1817+232+86*j if side>0 else -415-77*j)
					var birth=0.0 if k==0 else tm-clampf(src.distance_to(bp)/376.0,1.25,2.95)
					unit(k,i,j,src,bp,tm+j*.038,birth,side,.78)
	else:
		for k in 7:
			var tm=PUNCH[k]
			var root=hero(tm)
			addhit(tm,point_g(k),POW[k],[288,329,619,355,302,544,817][k],"punch",k)
			for j in [3,2,4,3,3,4,6][k]:
				var entry=[0,0,-1,1,0,-1,1][k]
				var dy=[0,-91,106,15,171,-169,58][j]+entry*(j%3)*17
				var bp=root+Vector2([107,203,228,332,365,376,478][j],dy)
				if k==5:bp.y+=23
				var src=bp+Vector2(1084+93*frac(j+k),entry*172+dy*.39+225.*sin(1.66*k+j*1.37))
				var birth=tm-2.11
				if k<3:
					src.x-=[707,337,87][k]
					birth=0
				unit(k,0,j,src,bp,tm+j*.038,birth,1,POW[k])
	mobs.sort_custom(func(a,b):return a[0].y<b[0].y)
	for m in mobs:
		shadow(m[0],65,m[1])
func draw_mobs(front):
	for m in mobs:
		if (m[0].y>feet.y+33)!=front:continue
		if not front and not fist:water(m[0],56.,.47*m[5],m[0].x*.03)
		var flash=gate(-.002,.008,.039,.128,m[6])
		body("m",m[2],m[0]-D*m[1],m[3],m[4]<0,1.0+1.12*flash,m[5],0,Color("e4ebea"))
func boss_damage():
	if not fist:return
	if fist:
		for i in range(7,11):
			addhit(PUNCH[i],point_g(i),POW[i],[1390,1690,2480,4440][i-7],"punch",i)
		for i in 3:
			addhit(GUARD[i],hero(GUARD[i])+Vector2([44,44,34][i],[-117,-119,-145][i]),[.76,1.11,1.44][i],0,"guard",i)
	else:
		for k in range(3,6):
			for i in 6:
				var dmg=[[482,531,553,514,470,500],[560,477,576,639,504,594],[586,584,638,537,564,691]][k-3][i]
				addhit(dtiming(k,i),spoint(k,i),1.98 if k==5 and i==5 else (1.09 if k==5 else .84),dmg,"stab",i)
		addhit(9.06,along(ZY,9.06)-D*24,.66,0,"evade")
		addhit(11.88,along(BZ,11.88)-R*90,1.26,0,"land")
	addhit(7.23,along(BG if fist else BZ,7.23),.94,0,"land")
	addhit(14.24,along(BG if fist else BZ,14.24),1.12,0,"land")
	if fist:addhit(11.27,along(BG,11.27),.83,0,"land")
	hp=sat(hp)
	delayed=sat(delayed)

func orbit(x,i):
	var ctr=hero(x)-D*76
	var theta=x*4.33+TAU*i/6.0
	return ctr+oval(198,theta,.449)+D*(sin(theta*2.0+x)*10-cos(theta)*21.0)
func blade(x,i):
	var k=0
	while k<2 and x>CAST[k+1]-.73:k+=1
	var q=x-CAST[k]
	var xy=orbit(x,i)
	if q<-.74:return xy
	var ctr=hero(CAST[k])-D*79
	var pos=ctr
	if k==0:pos+=Vector2([87,154,152,99,-133,-128][i],[-131,-55,28,104,-73,44][i])
	if k==1 or k==2:pos+=Vector2((161-7*i)*(1 if i not in [3,4] else -1),[-112,-39,41,-58,48,107][i])
	if k==3:pos+=Vector2([99,153,189,187,148,94][i],-147+52*i)
	if k==4:pos+=Vector2(106-i*56,-151+7*abs(i-2))
	if k==5:pos=Vector2(865,473)+oval(334,PI+.38+i*.472,.785)
	var dest=spoint(k,i)
	var n=(dest-pos).normalized()
	var d=x-dtiming(k,i)
	if d<-.31:return xy.lerp(pos,st(-.74,-.39,q))
	if d<=0:
		var r=pow(u(d,-.31,0),2.85)
		return pos.lerp(dest-n*49,r)+Vector2(-n.y,n.x)*sin(r*PI)*19*(-1 if i%2 else 1)
	if d<.096:return dest+n*(-49+116*d/.096)
	if d>.80:return xy
	var a=dest+n*67
	var b=a+n*146+Vector2(0,-127 if i%2 else 122)
	var c=xy+Vector2(108,-189 if i%2 else 201)
	return a.bezier_interpolate(b,c,xy,st(.096,.80,d))
func swords(front):
	if t>14.6:return
	for i in 6:
		var a=blade(t,i)
		var above=a.y<player.y-83
		if front==above:continue
		var k=0
		while k<2 and t>CAST[k+1]-.73:k+=1
		var d=t-dtiming(k,i)
		var q=t-CAST[k]
		var hint=gate(-.66,-.34,0,.13,q)
		var bright=gate(-.31,-.15,.088,.48,d)
		var angle=(a-blade(t-.01,i)).angle()
		if q>-.74 and d<0:
			var aim=(spoint(k,i)-blade(CAST[k]-.32,i)).angle()
			angle=lerp_angle((orbit(t,i)-orbit(t-.01,i)).angle(),aim,st(-.74,-.39,q))
		if d>=0 and d<.096:angle=(spoint(k,i)-blade(CAST[k]-.32,i)).angle()
		var opacity=1.0-st(6.72,7.1,t)
		var fac=(.83+.092*float(front)+.112*hint+.1*bright)*opacity
		var z=a
		var curve=PackedVector2Array([a])
		for j in range(1,14):
			var w=1.0-j/14.0
			var b=blade(t-.021*j,i)
			curve.append(b)
			if b.distance_squared_to(z)>3:
				var glowpower=opacity*(.51+.46*bright)*w
				draw_line(z,b,ink(SKY,.36*glowpower),(12+10*bright)*w,true)
				draw_line(z,b,ink(CYAN,.88*glowpower),(5+6*bright)*w,true)
				draw_line(z,b,ink(LIGHT,.84*glowpower),(1.66+2.55*bright)*w,true)
				if j%4==0:star(b+D*6*sin(i+3*j+t*7),16*w,LIGHT,.86*glowpower,angle,1.4)
			z=b
		if curve[0].distance_to(curve[-1])>22.:
			brush(curve,10.+bright*21.,DARK,(.36+.32*bright)*opacity,.27)
			brush(curve,6.+bright*11.,AQUA,.98*opacity,.17)
			brush(curve,2.1+bright*3.,LIGHT,.99*opacity,-.12)
		if hint>.05:
			glow(a,161,49,CYAN,.42*hint,angle)
			star(a+pol(43,angle),41+23*hint,CYAN,.82*hint,angle)
		if bright>.78:
			draw_line(a-pol(104,angle),a+pol(72,angle),ink(CYAN,.65),9.2,true)
			draw_line(a-pol(140,angle),a+pol(86,angle),ink(LIGHT,.85),2.15,true)
		jian(a+pol(fac*51,angle),angle,fac,opacity,bright>.47 or hint>.62)
func board():
	var x=gate(1.99,2.38,14.38,14.69,t)
	if x<.002:return
	var tip=player+Vector2(137,4)+D*(80*(1.0-st(1.99,2.4,t)))
	var h=tip-R*233
	var speed=sat(absf(hero(t-.18).x-player.x)/107.0)
	var len1=155+75*speed
	for i in 2:
		var a=h+Vector2(-18,6*i-6)
		var b=a-R*len1+D*(11*sin(t*7+i)-12)
		var c=a.lerp(b,.55)+D*11*sin(6.0*t+i*.7)
		for j in 11:
			var q=j/11.0
			var s1=quad(a,c,b,q)
			var s2=quad(a,c,b,q+1./11.)
			draw_line(s1,s2,ink(CYAN,(1.-q)*x*.51),6.8*(1.-q),true)
			draw_line(s1,s2,ink(LIGHT,(1.-q)*x*.92),1.8,true)
		for j in 6:
			var q=fposmod(1.76*t+frac(j+i*6),1.0)
			star(quad(a,c,b,q)+D*sin(i+j)*19,15*(1-q),LIGHT,(1-q)*x,.5,1.51)
	glow(player,321,47,CYAN,.84*x)
	jian(tip,-.012,2.33*x,x,true)
func big_enemy():
	if not fist or t<6.68:return
	var p=boss-D*bh
	var id=bframe()
	var index=(4 if fist else 8)+id
	var flash=0.0
	for h in hits:
		if h[4] in ["punch","stab"] and t-h[0]>7.5:flash=maxf(flash,1.0-st(.032,.118,h[0]))
	var alpha=1.0-st(14.17,14.63,t)
	var sc=.907 if fist else .944
	var charge=gate(7.77,8.16,8.39,8.7,t)+gate(11.34,11.79,12.11,12.35,t) if fist else gate(8.58,8.9,9.05,9.24,t)+gate(11.17,11.6,11.89,12.1,t)
	shadow(boss,157,bh)
	if charge>0:
		glow(p-D*108,380,362,RED,charge*.76)
		for j in 16:
			var q=fposmod(t*1.9+frac(j+3),1.)
			var a=p+Vector2((frac(j+7)-.53)*195,-12-q*215)
			draw_line(a,a+Vector2(-5,31)*(1.-q),ink(GOLD,charge*(1.-q)),3.2,true)
	if t>13.6:
		var rot=st(13.64,14.25,t)
		p+=Vector2(-67,15)*rot
		body("b",index,p,sc,true,1+flash*2.65,alpha,rot*.48)
	else:
		var dash=gate(8.10,8.25,8.34,8.475,t) if fist else gate(8.86,8.98,9.10,9.25,t)
		if dash>.02:
			for j in [4,3,2,1]:
				body("b",index,p+R*32*j,sc,true,1.36,(.46-.088*j)*dash,0,RED)
		body("b",index,p,sc,true,1.03+flash*1.57,alpha)
	if not fist:
		var slash=gate(8.94,9.07,9.11,9.48,t)
		if slash>0:
			var a=p-Vector2(140,72)
			for j in 5:
				var b=a+Vector2(610-j*38,32*sin(j+t))
				draw_line(a,b,ink(RED,.39*slash),29-j*5,true)
				draw_line(a,b,ink(HI,.95*slash),2,true)
			ring(a+R*165,264,.22,ink(RED,.72*slash),18,0,2.13,2.61)
			ring(a+R*165,268,.22,ink(LIGHT,.97*slash),3,0,2.22,2.29)
		if t>11.7 and t<12.19:
			var x=u(t,11.7,12.19)
			var a=Vector2(638,562)
			for j in 5:
				ring(a,138+j*7,1.17,ink(RED,(1.-x)*.89),8-j,0,-2.93+x*1.71,1.46)
	if id==1:
		var src=p+Vector2(48,-216) if fist else p+Vector2(-109,-253)
		glow(src,147,149,RED,.6+charge*.39)
		star(src,64,GOLD,.99,-t)
	if fist and id==2 and t>8:
		glow(p+Vector2(-110,-125),103,99,RED,.58)
	if t>14.17:
		var q=u(t,14.17,14.87)
		for i in 56:
			var a=p+Vector2(201*frac(i+3)-145,-66)+pol(q*183,frac(i+3.7)*TAU)-D*95*q
			disc(a,3.6*(1-q),.54,ink(GOLD,1.-q),i+5*q)
func fighter():
	var frame=gframe(t) if fist else zframe(t)
	shadow(feet,89,lift)
	var speed=sat(hero(t-.16).distance_to(player)/109.)
	if fist:
		for j in 11:
			var a=t-PUNCH[j]
			if a<-.55 or a>.37:continue
			var at=point_g(j)
			if absf(a)<.16:wake(at,-.15 if j!=9 else -1.42,106*POW[j],gate(-.16,-.04,.01,.15,a))
			if POW[j]>=1.1:
				var force=gate(-.55,-.24,-.05,.06,a)
				glow(player-D*76,222,182,GOLD,.75*force)
				for i in 14:
					var x=fposmod(4*t+frac(i),1.0)
					var b=player+Vector2(-45,-81)
					var r=pol((1.-x)*136+15,frac(i)*TAU)
					draw_line(b+r,b+r*.77,ink(HI,force*.77),2.55,true)
			if a>=-.14:dust(feet-R*47,a+.14,POW[j]*.77,-1.)
		for j in 3:
			var x=t-GUARD[j]
			if x>=0 and x<.66:
				var a=1.-st(.38,.66,x)
				for offset in [-47,46]:
					draw_line(feet+R*offset,hero(GUARD[j])+R*offset,ink(Color("422712"),.67*a),6)
					dust(feet+R*offset,x,.77,1.)
	else:
		sword_sky()
		swords(false)
		if t>1.96 and t<14.7:
			board_fan()
			board()
			if t<2.75:dust(feet,t-1.99,.93,-1)
			if t>14.46:dust(feet,t-14.51,.85,-1)
	var tag="g" if fist else "z"
	var sc=.65 if fist else .618
	if speed>.62:
		for j in [3,2,1]:
			var tx=t-.033*j
			body(tag,gframe(tx) if fist else zframe(tx),hero(tx),sc,false,1.23,speed*(.32-.075*j),0,GOLD if fist else CYAN)
	body(tag,frame,player,sc,fist and (t>6.73 and t<7.53 or t>11.02 and t<11.55),1.055)
	if fist:
		for j in 3:
			var x=t-GUARD[j]
			var a=gate(-.29,-.12,.10,.41,x)
			if a<.001:continue
			var at=player+Vector2(43,-122) if j<2 else player+Vector2(30,-148)
			var angle=-.07 if j<2 else -.70
			ward(at,angle,x,j)
			var ctr=at-pol(72,angle)
			for i in 4:
				ring(ctr,77+i*4,1.,ink(GOLD,a*(.88-i*.185)),3.3,angle,-.99,1.98)
			ring(ctr,76,1.,ink(HI,a),2.,angle,-.94,1.88)
			glow(at,74,89,GOLD,a*.71)
		if t>12.72 and t<13.57:
			var a=gate(12.72,13.06,13.39,13.57,t)
			ring(feet,117,.35,ink(GOLD,a),3)
			glow(player+Vector2(-40,-87),176,151,GOLD,a)
			star(player+Vector2(-40,-87),76,HI,a,t,1.54)
	else:
		swords(true)
		for j in 6:
			var a=t-CAST[j]
			if a>-.052 and a<.28:
				var hand=player+Vector2(59,-113)
				star(hand,46,HI,1-st(.018,.27,a),t,1.45)
				glow(hand,83,68,CYAN,1-st(.018,.27,a))

func text_at(p,txt,sz,color,outline=4,align=0):
	if color.a<.01:return
	var point=p
	if align:point-=R*FONT.get_string_size(txt,HORIZONTAL_ALIGNMENT_LEFT,-1,sz).x*(.5 if align==1 else 1.)
	draw_string_outline(FONT,point,txt,HORIZONTAL_ALIGNMENT_LEFT,-1,sz,outline,ink(INK,.89*color.a))
	draw_string(FONT,point,txt,HORIZONTAL_ALIGNMENT_LEFT,-1,sz,color)
func effects():
	for h in hits:
		var age=h[0]
		var at=h[1]
		var power=h[2]
		var kind=h[4]
		var j=h[5]
		if kind=="chain":
			if age<.43:spray(at,age,power*.69,.17,not fist)
			continue
		var fin=power>1.8
		if kind=="land":
			dust(at,age,1.3*power,-1.0)
			dust(at,age,1.1*power,1.0)
			arc_flash(at,age,245*power,.37,GOLD)
			spray(at,age,power,-1.53)
			impact(at,age,.52)
		elif kind=="guard":
			spray(at,age,power*.71,-1.87)
			arc_flash(at,age,137*power,.49,HI,1.36 if j==1 else 1.04)
			impact(at,age,power*.56)
		elif kind=="punch":
			fist_hit(at,age,power,j)
			var a=-1.29 if j==9 else -.19
			splatter(at,age,power,a,COAL)
			spray(at,age,power*.89,a)
			shock(at,age,power)
			impact(at,age,power*.76,.92 if fin else .0)
			if power>=1.2:
				dust(at+D*90,age,power)
				if age<.48:arc_flash(at+D*95,age,214*power,.29,GOLD)
		elif kind=="stab":
			sword_burst(at,age,j)
			spray(at,age,power*.84,.22*j-1.14,true)
			splatter(at,age,.62,0.,BLUEGREEN)
			impact(at,age,power*(.28 if not fin else .73),1.0 if fin else .0,true)
			if age<.27:
				var a=.78 if j%2 else -1.07
				glow(at,296*power,19,CYAN,(1.-age/.27)*.74,a)
				if j%2==0 or fin:
					thunder(at,at+Vector2(53-17*j,-(314 if t>12.81 else 83)),int(t*18)+j,CYAN,(1-age/.27)*.94)
			if fin:arc_flash(at,age,287,.83,CYAN)
		elif kind=="evade":
			arc_flash(at,age,112,.41,CYAN)
	for h in hits:
		var word=""
		var sz=24
		var color=HI
		var p=h[1]
		var age=h[0]
		var j=h[5]
		if age>.66:continue
		if h[4] in ["stab","punch"]:
			continue
			word=str(h[3])
			if h[4]=="punch":sz=int(26+h[2]*8);p+=Vector2(42,-31)
			elif t>7:p+=Vector2((j-2.5)*39,-21-43*(j%2))
			else:p-=D*34
			if h[2]>1.26:sz+=11;color=GOLD
		elif h[4]=="evade":
			word="闪避";color=CYAN;p=player-Vector2(68,102)
		elif h[4]=="guard":
			word="格挡";color=GOLD;p+=Vector2(-124,-98);sz=32
		if word.is_empty() or clean:continue
		p-=D*(43+67*fast_out(age/.8))
		text_at(p,word,sz+int(8*(1.-st(.01,.17,age))),ink(color,1.-st(.32,.66,age)),5,1)
func meter(at,width,h,value,col,trail=0.0):
	var sl=6.0
	var d=Vector2(width,h)
	draw_colored_polygon(PackedVector2Array([at+Vector2(-2,-2),at+Vector2(width+2,-2),at+Vector2(width-sl+2,h+2),at+Vector2(-sl-2,h+2)]),Color("d4ab68"))
	draw_colored_polygon(PackedVector2Array([at,at+R*width,at+d-R*sl,at-R*sl+D*h]),Color("231819"))
	for p in [0,1]:
		var w=width*(trail if p==0 else value)
		if w<=.001:continue
		var c=Color("e3b875") if p==0 else col
		draw_colored_polygon(PackedVector2Array([at,at+R*w,at+R*(w-sl)+D*h,at-R*sl+D*h]),c)
		draw_line(at+D,at+R*w+D,ink(LIGHT,.52),1.5,true)
func diamond(at,siz,c):
	var corners=PackedVector2Array([at-R*siz,at-D*siz,at+R*siz,at+D*siz,at-R*siz])
	draw_colored_polygon(corners,c)
	draw_polyline(corners,Color("eac584"),1.45,true)



const BOUND=[Rect2(4,2,300,306),Rect2(319,3,297,304),Rect2(630,4,291,294),Rect2(950,4,302,294),Rect2(5,332,291,279),Rect2(326,334,285,274),Rect2(625,340,309,266),Rect2(950,316,304,249),Rect2(41,620,251,303),Rect2(322,626,288,290),Rect2(634,625,282,282),Rect2(966,625,270,288),Rect2(31,953,261,294),Rect2(323,958,306,289),Rect2(639,915,263,332),Rect2(954,933,299,269)]
const SOLES=[300,294,287,288,601,599,599,534,915,903,892,905,1241,1242,1243,1189]
const SPINE=[158,481,779,1113,139,462,774,1117,148,464,767,1097,145,466,777,1100]
func other(i,p,hue=Color.WHITE,opacity=1.,angle=0.,flip=false):
	var box=BOUND[i]
	shift(p,angle,Vector2(-.59 if flip else .59,.59))
	draw_texture_rect_region(PAIR,Rect2(box.position-Vector2(SPINE[i],SOLES[i]),box.size),box,ink(hue,opacity))
	shift()
func water(x,size,f,v):
	if f<.01:return
	var q=fposmod(t*1.25+v,1.)
	for j in 2:
		var d=fposmod(q+.5*j,1.)
		var m=(.4+d*.85)*size
		ring(x,m,.255,ink(BLUEGREEN,.38*(1.-d)*f),2.3,0,.5,2.54)
		ring(x,m+2,.255,ink(Color.WHITE,1.0*(1.-d)*f),3.9,-.013,2.1,4.8)
func splatter(p,age,w,a,c):
	if age<0 or age>.48:return
	var q=age/.48
	var f=1.-q
	for i in int(16*w):
		var ang=a+(frac(i+4.1)-.5)*1.37
		var speed=59.+148.*frac(i+.12)
		var end=p+pol((9.+speed*fast_out(q*1.46))*w,ang)+D*q*q*57
		disc(end,(2.+frac(i)*3.3)*w*f,.58,ink(c,.87*f),ang)
		if i%3==0:
			draw_line(end-pol(speed*.46*f*f*w,ang),end,ink(c,.69*f),4.5*w*f,true)
func atmosphere(k):
	# Background and feet stay registered while the lens follows the actors.
	var scale_map=(1.025+cam_lens*.17)
	var half=MID*scale_map
	var parallax=quake*.33+(Vector2(800,460)-focus_pt)*Vector2(.053,.022)
	parallax=parallax.clamp(-half+MID,half-MID)
	shift(-position/zoom,0.,Vector2.ONE/zoom)
	var tint=Color.WHITE
	if chapter==3:tint=Color.WHITE.lerp(Color("e4e2f0"),gate(1.,4.,17.,19.2,t))
	scenery.texture=LANDS[k]
	scenery.position=(MID+parallax-position)/zoom
	scenery.scale=half*2./scenery.texture.get_size()/zoom
	scenery.modulate=tint
	var ground=Vector2(800.,465.)+(Vector2(800.,450.)-focus_pt)*Vector2(.36,.225)+quake*.77
	court.position=(ground-position)/zoom
	court.scale=Vector2.ONE*(1.+cam_lens*.79)/zoom
	court.modulate=Color(1.,1.,1.,.43 if chapter==0 else [.91,.78,.86][k])
	court.show_scene(k)
	shift()
	reflections()
	shift(-position/zoom,0.,Vector2.ONE/zoom)
	if bright>.02:draw_rect(Rect2(O,SIZ),ink(Color("182039"),bright))
	shift()
func leafwind(kind):
	for i in (7 if kind==1 else 4):
		var u=fposmod(t*.108+frac(i+29.7),1.)
		var x=-475.+u*1042.+618.*frac(i+.18)+sin(t*1.99+i)*88.
		var p=Vector2(x,-248.+1210.*u+32.*cos(t*2.+i))
		var a=.59*gate(0.,.08,.79,1.,u)
		var col=Color("a63819") if kind==1 else Color("2d6053")
		var phi=1.5*t+i*8.
		shift(p,phi,Vector2(1.,.34+abs(sin(i+t*4.))*.66))
		if kind==1:
			draw_colored_polygon(PackedVector2Array([Vector2(-15,0),Vector2(-4,-3),Vector2(-5,-10),Vector2(3,-4),Vector2(10,-9),Vector2(7,-1),Vector2(17,1),Vector2(4,4),Vector2(2,12),Vector2(-4,4)]),ink(col,a))
		else:
			draw_colored_polygon(PackedVector2Array([Vector2(-23,0),Vector2(-3,-6),Vector2(9,-4),Vector2(22,1),Vector2(6,2),Vector2(-8,2)]),ink(col,a))
	shift()
func framed(pt,mag,offset=O):
	focus_pt=pt
	cam_lens=mag-.60
	zoom=mag
	quake=offset
	scale=Vector2.ONE*zoom
	position=MID-pt*zoom+offset
func glyph(p,txt,sz,col,opacity=1.,align=1):
	var wid=FONT.get_string_size(txt,HORIZONTAL_ALIGNMENT_LEFT,-1,sz).x
	var pt=(p-R*(wid*align*.5)).round()
	draw_string_outline(FONT,pt,txt,HORIZONTAL_ALIGNMENT_LEFT,-1,sz,3,ink(PAPER,.80*opacity))
	draw_string(FONT,pt,txt,HORIZONTAL_ALIGNMENT_LEFT,-1,sz,ink(col,opacity))
func danger(at,a):
	if a<.01:return
	glow(at,132,105,PAPER,.98*a)
	glyph(at+D*17.,"危",50+int(10.*(1.-a)),Color("af1b11"),a)
func round_intro():
	framed(Vector2(800.,450.),.585+st(0,3.5,t)*.026)
	atmosphere(0)
	leafwind(0)
	for j in 4:
		var phase=st(.0,1.46,t-.10*j)
		var p=Vector2(184+j*411-172*(1.-phase),561.+sin(j*1.7)*34.+(1.-phase)*66.)
		shadow(p,92.)
		water(p,139.,.86,j*.31)
		var rise=sin(clock*3.5+.53*j)*1.4
		var k=[1,2,3,2][int(phase*12)%4] if phase<.969 else 0
		if k:rise+=abs(sin(phase*6.*PI))*5.
		p.y-=rise
		if j==0:
			body("z",k if k else (10 if t>2.03 else 8 if t>1.8 else 15),p,.64)
			var spark=p+Vector2(167.,-115.+9.*sin(clock*3.))
			jian(spark,-.041,.85,phase,false)
			jian(p+Vector2(99.-15.*phase,-206.-9.*sin(t*2.)),-.31,.65,phase,false)
		elif j==1:
			body("g",k if k else (8 if t<2.1 else 4 if t<2.3 else 5 if t<2.94 else 8),p,.69)
			if t>2.3 and t<2.94:star(p+Vector2(72,-124),59.,GOLD,1.0,.4)
		elif j==2:
			other(k if k else (0 if t<2.16 else 4 if t<2.41 else 5),p)
			if t>2.41:
				for n in 3:
					var x=p+Vector2(75,-92+n*6)
					draw_line(x,x+Vector2(63.,-32.+9.*n),ink(VERMILION,.84),2.79,true)
		else:
			other(8+k,p)
			lantern(p+Vector2(-91,-110+sin(t*4.)*12))
func lantern(p):
	var c=Color("17635f")
	glow(p,104,116,CYAN,.82)
	disc(p,17,1.16,ink(c,.98))
	disc(p,12.,1.33,ink(Color("91f2cf"),1.))
	draw_line(p-D*20.-R*22.,p-D*20.+R*22.,COAL,5.,true)
	draw_line(p-D*23.-R*12.,p-D*23.+R*12.,COAL,6.,true)
	draw_line(p+D*20.-R*15.,p+D*20.+R*15.,COAL,4.,true)
	draw_line(p+D*21,p+D*42+R*5.*sin(6*t),c,3.,true)
	star(p,38,Color("fffad1"),.93,t*.36)
func battle():
	feet=along(GU if fist else ZY,t)
	player=hero(t)
	lift=feet.y-player.y
	boss=along(BG if fist else BZ,t)
	bh=(1.-st(6.65,7.23,t))*514
	if fist:bh+=jump(t,10.62,11.27,164)+jump(t,11.62,12.1,119)
	bh+=jump(t,13.57,14.24,168)+jump(t,14.24,14.53,28)
	var weight=0.
	var age=0.
	if fist:
		for i in 11:
			var d=t-PUNCH[i]
			if d>=0 and d<.39:weight=POW[i]*exp(-d*11.);age=d
		for tm in GUARD+[7.23,11.27,14.24]:
			if t>tm and t<tm+.27:weight=1.03*exp(-(t-tm)*11.);age=t-tm
	else:
		for tm in CAST:
			if t>tm+.34 and t<tm+.6:age=t-tm-.34;weight=.52*exp(-age*11.)
	var off=Vector2(sin(age*82+.54),.55*sin(age*116-.96))*weight*6.5
	var focus=Vector2(800.,425.).lerp(feet+Vector2(178.,-84.-lift*.5),.43)
	var mag=.605+.009*sin(t*1.91)
	if fist:
		focus=focus.lerp((boss+feet)*.5-D*75,st(6.56,7.37,t)*.73)
		mag+=.045*gate(7.5,8.4,10.59,11.33,t)+.052*gate(11.69,12.09,13.56,14.11,t)
		bright=.16*gate(12.71,13.22,13.44,13.99,t)
	framed(focus,mag+weight*.019,off)
	atmosphere(1 if fist else 0)
	if fist:
		if t>7.23 and t<8.35:fissure(Vector2(1182,560),t-7.23,151)
		if t>12.1 and t<13.26:fissure(Vector2(656,563),t-12.10,162)
		if t>14.24:fissure(Vector2(1290,555),t-14.24,174)
	else:water(feet,114.,.94,0.)
	make_mobs()
	boss_damage()
	draw_mobs(false)
	if fist:tiger_wind()
	big_enemy()
	fighter()
	draw_mobs(true)
	effects()
	if fist:danger(player-D*276.-R*18.,gate(7.86,7.96,8.36,8.46,t)+gate(11.54,11.66,12.04,12.15,t))
	leafwind(1 if fist else 0)

func _draw():
	for spirit in souls:spirit.hide()
	for dim in soot:dim.hide()
	hits.clear()
	mobs.clear()
	last=-100.
	combo=0
	down=0
	hp=1.
	delayed=1.
	bright=0.
	post_priority=-1.
	post.material.set_shader_parameter("force",0.)
	if clean and clock>45.45:
		framed(Vector2(800,450),.60)
		atmosphere(2)
	elif chapter==0:round_intro()
	elif chapter<=2:battle()
	else:endfight()
	post.visible=post_priority>.018
	if not clean:titles()

# Each track describes the projected ground contact point. Vertical displacement
# of each leap is independent. Contacts, pose keys, hit-stop and sound use the same clock.
const SUN=[[0,-242,518],[.86,379,495],[1.28,412,492],[1.69,881,478],[1.88,881,478],[2.39,603,545],[2.81,560,551],[3.12,639,789],[3.55,646,786],[4.18,622,635],[4.64,805,582],[5.28,1173,692],[5.48,1173,692],[6.02,871,786],[6.55,614,584],[7.18,546,519],[7.56,548,519],[7.95,921,441],[8.15,921,441],[8.68,739,520],[9.29,579,572],[9.64,691,761],[10.42,973,736],[10.82,1153,728],[11.19,954,705],[11.36,964,705],[11.77,1042,704],[12.06,1042,704],[12.58,1187,728],[12.91,1187,728],[13.55,762,642],[14.01,610,635],[14.5,619,623],[14.85,415,389],[15.39,409,390],[15.78,684,507],[16.16,925,541],[16.46,881,585],[16.91,639,634],[17.17,559,594],[17.65,1006,576],[17.96,1006,576],[18.61,781,631],[19.9,808,617]]
const ZHU=[[0,-156,754],[.93,204,717],[1.6,280,680],[2.13,306,670],[2.88,197,720],[3.33,169,721],[3.74,-26,464],[4.41,98,381],[5.,233,385],[6.,295,383],[6.53,152,527],[7.17,166,615],[8.1,286,752],[8.83,335,722],[9.15,283,724],[9.58,84,481],[10.,81,476],[10.51,132,383],[11.38,296,459],[12.18,282,458],[13.06,235,381],[13.92,270,444],[14.6,253,674],[15.12,233,744],[16.1,249,722],[16.85,311,761],[17.61,353,719],[19.95,424,666]]
const HUA=[[0,1830,728],[.95,1399,734],[1.79,1197,697],[2.48,1134,699],[3.04,1103,697],[3.36,1141,681],[3.72,349,705],[3.98,321,715],[4.47,568,693],[4.76,798,694],[5.18,1269,695],[5.35,1281,695],[5.76,1509,663],[6.15,1412,663],[6.58,1144,717],[7.27,1093,713],[7.82,1265,719],[8.5,1247,736],[9.,1200,729],[9.36,404,727],[9.7,404,727],[10.09,550,705],[10.76,763,708],[11.17,803,701],[11.43,760,708],[11.76,866,712],[12.07,959,721],[12.57,1048,733],[12.75,1054,733],[13.49,1700,706]]
const LU=[[0,1937,387],[.78,1224,406],[1.52,1043,459],[1.74,1006,469],[2.14,1218,421],[2.49,1151,467],[2.8,1125,509],[3.08,367,537],[3.38,383,533],[4.11,884,398],[4.65,1176,391],[5.24,1156,421],[5.81,946,461],[6.18,861,473],[6.64,947,440],[7.22,1163,426],[7.95,1064,433],[8.39,1367,374],[9.25,1410,399],[9.75,1274,388],[10.04,352,473],[10.22,309,470],[10.74,500,417],[11.22,1027,398],[12.16,1193,376],[13.28,1330,438],[14.38,1199,490],[14.7,187,638],[15.,226,634],[15.59,863,511],[15.87,1040,505],[16.17,1089,525],[16.62,1306,591],[17.23,1243,569],[17.66,1173,552],[17.8,1186,565],[18.51,1590,513],[18.88,1615,536],[20.,1628,535]]
const CUTS=[1.70,5.28,7.95,11.20,11.78,12.59,16.15,17.68]
const TIES=[2.23,4.60,6.42,7.65,10.61,12.37,13.91,15.81,17.46]
const TARGS=[1,0,1,0,0,0,1,1,1]
const DIVE=[3.0,3.74,6.17,9.36,10.03,14.68,15.59]
const CLASH=[[1.70,1,.14],[2.23,0,.09],[4.60,0,.09],[5.28,0,.17],[6.42,1,.15],[7.65,0,.08],[7.95,1,.19],[10.61,0,.1],[11.20,0,.1],[11.78,0,.12],[12.37,0,.10],[12.59,0,.15],[13.91,1,.1],[15.81,1,.09],[16.15,1,.12],[17.46,1,.07],[17.68,1,.14]]
var hua_hp=1.
var lu_hp=1.
func useHP(who,x):
	var fraction=1.
	for hit in CLASH:
		if hit[1]==who:fraction-=hit[2]*st(hit[0]-.014,hit[0]+.084,x)
	return sat(fraction)
func motion_height(path,x):
	if path==SUN:
		return jump(x,1.28,2.22,113)+jump(x,2.8,3.49,85)+jump(x,4.69,5.87,96)+jump(x,6.01,6.92,124)+jump(x,7.6,8.45,126)+jump(x,9.26,9.98,81)+jump(x,12.08,12.76,107)+jump(x,14.28,15.28,113)+jump(x,15.77,16.68,143)+jump(x,17.21,18.5,172)
	if path==ZHU:return jump(x,3.26,4.21,105)+jump(x,6.04,6.92,56)+jump(x,9.13,9.9,113)+jump(x,14.17,14.9,65)+jump(x,16.68,18.37,128)
	if path==LU:return 452.*(1.-st(.05,.78,x))+jump(x,1.70,2.23,49)+jump(x,3.34,4.63,126)+jump(x,5.5,6.17,219)+jump(x,7.95,8.42,77)+jump(x,10.2,11.33,185)+jump(x,14.96,15.58,142)+jump(x,16.15,16.74,77)+jump(x,17.72,18.51,196)
	return 361.*(1.-st(.1,.95,x))+jump(x,5.28,5.83,106)+jump(x,7.65,8.28,55)+jump(x,10.62,11.05,72)+jump(x,12.61,13.44,178)
func body_at(path,x):
	return along(path,x)-D*motion_height(path,x)
func running(path,x):
	var dst=along(path,x)-along(path,x-.026)
	if dst.length()<1.6:return 0
	var s=0.
	for j in range(1,path.size()):
		if x<path[j-1][0]:break
		s+=Vector2(path[j][1]-path[j-1][1],path[j][2]-path[j-1][2]).length()*st(path[j-1][0],path[j][0],x)
	return [1,2,3,2][int(s/38.)%4]
func lead(x):
	var id=running(SUN,x)
	if motion_height(SUN,x)>36:id=7
	for a in CUTS:
		var f=x-a
		if f>=-.393 and f<=.37:
			if f<-.212:return 4
			if f<-.075:return 5
			if f<.2:return 7 if a in [1.70,5.28,7.95,12.59,16.15] else 6
			return 4 if motion_height(SUN,x)<22 else 5
	return id
func scholar(x):
	var id=8+running(ZHU,x)
	if motion_height(ZHU,x)>41:id=15
	for a in TIES:
		var f=x-a
		if f>=-1.03 and f<.066:
			if f<-.84:return 12
			if f<-.62:return 14
			return 13 if motion_height(ZHU,x)<32 else 15
	return id
func villain(who,x):
	var id=0
	var strike=[3.74,9.36,11.75] if not who else [3.,6.17,10.03,14.68,15.59,17.71]
	for tm in strike:
		var f=x-tm
		if f>-.84 and f<.26:id=1 if f<-.14 else 2
	if x<1.16:id=1 if x<(.78 if who else .95) else 2
	for c in CLASH:
		if who==c[1] and x>=c[0] and x<c[0]+.25:id=3
	if x>(17.68 if who else 12.59):id=3
	return id
func foe(who):
	var path=LU if who else HUA
	var p=body_at(path,t)
	var ground=along(path,t)
	var end=17.68 if who else 12.59
	var fade=1.-st(end+.67,end+1.19,t)
	if fade<.003:return
	var main=INDIGO if who else VERMILION
	var id=villain(who,t)
	var sc=.88 if who else .837
	var h=ground.y-p.y
	var strong=0.
	var hurt=0.
	var turn=t>11.03 and t<12.75 and not who
	for tm in ([3.,6.17,10.03,14.68,15.59,17.71] if who else [3.74,9.36,11.75]):
		strong=maxf(strong,gate(-.72,-.33,-.095,.04,t-tm))
	for ev in CLASH:
		if ev[1]==who:hurt=maxf(hurt,gate(-.012,0.,.04,.178,t-ev[0]))
	shadow(ground,152*fade,h)
	var travel=p-body_at(path,t-.03)
	if strong>.01:
		var hand=p+Vector2(-73 if who else 32,-191)
		glow(hand,144,112,main,.59*strong)
		star(hand,73,GOLD if !who else Color("b272ff"),.9*strong,t*5)
		if who:thunder(hand,hand+Vector2(118,46),int(t*12),Color("7438b7"),strong*.87)
	if travel.length()>40 and t<end+.02:
		for j in range(4,0,-1):
			body("b",(8 if who else 4)+id,body_at(path,t-.024*j),sc,not turn,1.03,(.31-.06*j)*fade,-.05,main)
	var lean=-.066*sat(travel.length()/16.) if id!=3 else .088
	p.y-=2.9*sin(3.14*t+who)
	if id==0 and h<10:
		p.y-=4.2*abs(sin(ground.x/51.0))*sat(abs(travel.x)/6.)
	var r=st(end+.078,end+.92,t)
	body("b",(8 if who else 4)+id,p,sc,not turn,1.+hurt*1.11,fade,lean+.65*r)
	if t>end+.53:
		var age=t-end-.53
		for j in 37:
			var theta=frac(j+6.71)*TAU
			var q=pol(53.+122.*age,theta)
			var point=p+q+Vector2(85.,-45.-age*97.)
			disc(point,5.*fade,.44,ink(main,fade),theta)
			if j%6==1:star(point,53.*fade,GOLD,fade,theta)
func silk(a,b,c,w,tone,opacity,full=true):
	if opacity<.01:return
	var prev=a
	for j in range(1,31):
		var x=j/30.
		var point=quad(a,c,b,x)
		var edge=pow(sin(PI*x*.999),.84)
		var size=w*(.04+.96*edge)*opacity
		draw_line(prev,point,ink(tone,opacity*.22),size*1.68,true)
		draw_line(prev,point,ink(tone,opacity*.85),size*.78+.16,true)
		if full:
			draw_line(prev,point,ink(Color("fffce9"),opacity*.90),size*.22+.1,true)
			if j%5==0 and j<30:disc(point-D*(edge*size),2.83*opacity,.50,ink(tone,opacity),x*2.)
		prev=point
func claws(i):
	var at=CUTS[i]
	var f=t-at
	if f<-.32 or f>.57:return
	var path=LU if i in [0,2,6,7] else HUA
	var x=body_at(SUN,at)
	var direct=-1 if i in [3,4,5] else 1
	var contact=body_at(path,at)-D*115-R*(31.*direct)
	var a=body_at(SUN,at-.30)+Vector2(12*direct,-94.)
	var fade=gate(-.31,-.12,.02,.34,f)
	crimson_cut(i,a,contact,f,direct)
	var head=1.-pow(1.-st(-.28,.02,f),.72)
	for y in [-1,0,1]:
		var tail=a+D*float(y)*13.
		var goal=contact+Vector2(58.*direct,31.*y)
		var ctrl=a.lerp(contact,.53)+Vector2(0,-90.+22.*y)
		var mid=quad(tail,ctrl,goal,head)
		silk(tail,mid,tail.lerp(ctrl,head),14. if i==7 else 8.,VERMILION,fade,y==0)
	if f>=0.:
		splatter(contact,f,.96 if i!=7 else 1.53,-.24 if direct==1 else 3.28,COAL)
		spray(contact,f,1.2 if i!=7 else 1.84,-.23 if direct==1 else 3.21)
		impact(contact,f,1.24 if i in [5,7] else .50,1. if i==7 else .57 if i==5 else 0.,false)
		if i==7 or i==5:shock(contact,f,1.59)
func ghost_stream(i):
	var tm=TIES[i]
	var x=t-tm
	if x<-.76 or x>1.08:return
	var track=LU if TARGS[i] else HUA
	var tip=body_at(ZHU,tm-.6)+Vector2(95,-103)
	var dest=body_at(track,tm)-D*48.
	var ctr=tip.lerp(dest,.54)+Vector2(48.,161.*(-1 if i in [1,3,5] else 1))
	var shoot=st(-.705,.015,x)
	var fade=gate(-.72,-.53,-.037,.40,x)
	var jade=Color("285f97") if i in [1,4,6] else Color("158c80")
	if fade>.001:
		for j in 2:
			var tail=tip+D*(9.*j)
			var c=ctr+D*(48.*j)
			var now=quad(tail,c,dest,shoot)
			var point=tail.lerp(c,shoot)
			silk(tail,now,point,17 if j==0 else 6,jade,.93*fade)
			if j==0:
				spectral_head(now,(now-point).angle(),fade)
				glow(now,94.,80.,CYAN,.74*fade)
				star(now,49.,LIGHT,fade,clock*4)
		for j in range(10):
			var q=shoot*frac(j*3.7+.23)
			var pt=quad(tip,ctr,dest,q)+D*11.*sin(t*13.+j)
			disc(pt,4.*fade,.56,ink(jade,fade),q)
	if x<0:return
	var foot=body_at(track,t)-D*16.
	var alpha=gate(-.036,.072,.37,.84,x)
	for j in 3:
		var y=foot.y-j*31.-x*38.
		var ang=t*4.+j*.84
		var pt=Vector2(foot.x,y)
		ring(pt,100+j*11,.29,ink(jade,.87*alpha),6.-j,0.,ang,4.63)
		ring(pt+D*2.,96+j*11,.29,ink(Color.WHITE,alpha),2.,0.,ang+.57,4.)
		star(pt+oval(100+j*11,ang,.29),26.,CYAN,alpha,t)
	spray(dest,x,.77,-1.27,true)
	impact(dest,x,.27,0.,true)
func incoming(i):
	var tm=DIVE[i]
	var x=t-tm
	if x<-.67 or x>.73:return
	var target=ZHU if i in [1,3,4] else SUN
	var who=i not in [1,3]
	var path=LU if who else HUA
	var col=Color("592592") if who else Color("9c331c")
	var dst=body_at(path,tm)-D*103.
	var src=body_at(path,tm-.32)-D*113.
	var a=gate(-.58,-.48,-.12,-.038,x)
	if i!=6:danger(body_at(target,t)-D*229.,a)
	var f=gate(-.21,-.04,.04,.36,x)
	enemy_swipe(dst,src,x,who,i)
	if f>.001:
		if i==2:
			silk(src,dst+D*96.,dst-R*195.,28.,col,f)
		else:
			var end=dst-R*185
			var c=src.lerp(end,.4)+D*71.
			silk(src,end,c,38.,col,f)
			silk(src-D*30.,end+D*47.,c-R*46.,9.,COAL,f,false)
			if x>0. and who:thunder(dst+R*179.,end,int(t*14),Color("9c4dce"),f*.73)
	if x>=0.:
		impact(dst,x,.49,0.,false)
		if not who or i==2:
			var floor0=along(path,tm)
			fissure(floor0,x,195.)
			arc_flash(floor0,x,253.,.37,AO)
			splatter(floor0,x,1.18,-.88,COAL)
		else:
			arc_flash(dst,x,132.,.41,INDIGO,.31)
func endfight():
	var tempo=gate(11.7,12.39,12.76,13.45,t)+gate(16.65,17.43,17.77,18.69,t)
	var focus=Vector2(805.,420.).lerp((along(SUN,t)+along(LU,t)+along(ZHU,t))*.3333-D*128.,.25)
	var weight=0.
	var q=0.
	for hit in CLASH:
		var f=t-hit[0]
		if f>=0. and f<.41:weight=hit[2]*6.42*exp(-f*10.);q=f
	for hit in DIVE+[.78,.95]:
		var f=t-hit
		if f>=0. and f<.41:weight=.93*exp(-f*12.);q=f
	bright=.12*tempo
	framed(focus,.598+.019*sin(t*.73)+.026*tempo+weight*.013,Vector2(cos(q*91.),.51*sin(q*99.))*weight*6.7)
	atmosphere(2)
	hua_hp=useHP(0,t)
	lu_hp=useHP(1,t)
	for i in 2:
		var a=t-(.78 if i else .95)
		if a<.62 and a>=0.:
			var p=along(LU if i else HUA,t-a)
			dust(p,a,1.0,-1.)
			arc_flash(p,a,156.,.29,AO)
			fissure(p,a,126.)
			impact(p,a,.62)
	var s=body_at(SUN,t)
	var z=body_at(ZHU,t)
	var back=t>10.88 and t<12.95
	for tr in [SUN,ZHU]:
		var p=along(tr,t)
		var lift2=motion_height(tr,t)
		shadow(p,96.,lift2)
		if (p-along(tr,t-.035)).length()>27.:
			for n in [3,2,1]:
				var then=t-.028*n
				if tr==SUN:other(lead(then),body_at(SUN,then),VERMILION,.42-.105*n,.0,back)
				else:other(scholar(then),body_at(ZHU,then),BLUEGREEN,.42-.105*n)
	underworld()
	spirit_tide()
	foe(1)
	foe(0)
	other(lead(t),s-D*(2.2*sin(t*5.3)),Color.WHITE,1.,0.,back)
	other(scholar(t),z-D*(2.5*sin(t*5.1)),Color.WHITE)
	lantern(z+Vector2(-77.,-112.+sin(t*3.)*10.))
	for i in CUTS.size():claws(i)
	for i in TIES.size():ghost_stream(i)
	for i in DIVE.size():incoming(i)


func stroke_text(p,label,size=22):
	glyph(p,label,size,COAL,1.,0)
func emblem(p,letter):
	draw_rect(Rect2(p-R*17.-D*18.,Vector2(34,36)),Color("9a3428"))
	draw_rect(Rect2(p-R*15.-D*16.,Vector2(30,32)),ink(PAPER,.8),false,1.)
	draw_string(FONT,(p+Vector2(-11.,8.)).round(),letter,HORIZONTAL_ALIGNMENT_LEFT,-1,22,PAPER)
func thinbar(p,len1,val,col,lag):
	if p.y<180:emboss(p,len1,col)
	var a=PackedVector2Array([p,p+R*len1,p+R*(len1-6)+D*8,p+D*8-R*6])
	draw_colored_polygon(a,ink(COAL,.28))
	for i in 2:
		var w=len1*clampf(val if i else lag,0.,1.)
		if w>6.:
			draw_colored_polygon(PackedVector2Array([p,p+R*w,p+R*(w-6)+D*8,p+D*8-R*6]),col if i else Color("c59648"))
func titles():
	shift(-position/zoom,0,Vector2.ONE/zoom)
	hud_mat()
	if chapter==0:
		var r=gate(.025,.45,2.93,3.45,t)
		glyph(Vector2(800,108),"三 国 传",61,COAL,r)
		glyph(Vector2(800,159),"云 纹 斗 法",26,VERMILION,r)
		if r>.45:
			for side in [-1,1]:
				var p=Vector2(800,149)+R*105.*side
				draw_line(p,p+R*side*105,ink(AO,r*.63),1.4,true)
		var j=0
		for name1 in ["赵云  ·  剑修","关羽  ·  体修","孙尚香  ·  魔修","诸葛亮  ·  鬼修"]:
			var p=Vector2(184+j*411,560.)*zoom+position
			glyph(Vector2(p.x,606),name1,22,COAL,gate(1.45+j*.10,1.89+j*.10,2.95,3.42,t))
			j+=1
	elif chapter<=2:
		emblem(Vector2(64,819),"贰" if fist else "壹")
		stroke_text(Vector2(100,829),"关羽  ·  体修" if fist else "赵云  ·  剑修",27)
		var energy=.97
		if fist:
			for j in 11:energy-=.056*POW[j]*st(PUNCH[j]-.1,PUNCH[j]+.1,t)
			for q in GUARD:energy+=.109*st(q,q+.38,t)
		else:
			energy-=.047*clampf(t-2.,0.,12.)
			for q in CAST:energy-=.105*st(q-.05,q+.13,t)
		thinbar(Vector2(48.,854.),186.,energy,Color("217a84"),energy)
		var part="青篁剑阵" if !fist else "崩山劲" if t<6.7 else "玄鳞护体" if t<9.18 or (t>11.42 and t<12.64) else "破山拳"
		if not fist and t>4.97:part="青龙引剑"
		if fist and (t>12.72 or (t>5.79 and t<6.72)):part="白虎破山"
		glyph(Vector2(1544,840),part,25,COAL,.95,2)
		if fist and t>6.7 and t<14.44:
			glyph(Vector2(800,64),"华 雄",27,COAL)
			thinbar(Vector2(639,85),322,hp,VERMILION,delayed)
		elif combo>2 and t-last<1.1:
			glyph(Vector2(1543,787),str(combo)+" 连击",24,VERMILION,gate(.0,.07,.81,1.09,t-last),2)
	else:
		if t<18.24:
			emblem(Vector2(64,819),"叁")
			stroke_text(Vector2(100,829),"云台双煞",27)
		if t>.2 and t<18.25:
			for j in [0,1]:
				var s=Vector2(623+j*355.,68.)
				glyph(s,"华  雄" if !j else "吕  布",26,COAL,.39 if !j and t>13. else 1.)
				thinbar(s+Vector2(-132,22),264,lu_hp if j else hua_hp,INDIGO if j else VERMILION,useHP(j,t-.26))
			glyph(Vector2(1554,829),"孙尚香  ·  诸葛亮",22,COAL,1.,2)
			var artname="灵鹤缚魂" if (3.70<t and t<5.18) or (9.79<t and t<11.13) or (13.10<t and t<14.58) else "朱雀焚天" if (7.38<t and t<8.56) or (11.98<t and t<13.19) or (17.05<t and t<18.25) else ""
			if artname!="":glyph(Vector2(1554,782),artname,24,BLUEGREEN if artname=="灵鹤缚魂" else VERMILION,.99,2)
		if t>18.18:
			var r=gate(18.18,18.57,19.47,19.92,t)
			glyph(Vector2(800,86),"双 将 伏 诛",48,COAL,r)
			glyph(Vector2(800,138),"云 台   ·   破 阵",24,VERMILION,r)
	var time_end=[3.5,7.,15.,20.][chapter]
	var cover=1.-st(.0,.22,t)+st(time_end-(.45 if chapter==3 else .23),time_end,t)
	if cover>.0:draw_rect(Rect2(O,SIZ),ink(PAPER,cover))
	shift()


# Stroke meshes taper smoothly. Two-tone ridgelines keep the ink legible on a light ground.
const GHOSTS=[preload("res://art/soul0.png"),preload("res://art/soul1.png"),preload("res://art/soul2.png"),preload("res://art/soul3.png")]
const SOUL_INK=preload("res://spirit.gdshader")
const JADE=Color("068476")
const AQUA=Color("85ffed")
const VERM=Color("b41f21")
const FIRE=Color("ff6026")
const AMBER=Color("c67015")
const AURA=[Color("21edce"),Color("ffd970"),Color("ff9148"),Color("9ef6ff")]
var souls=[]
var soot=[]
func init_souls():
	for j in 4:
		var dim=Sprite2D.new()
		dim.texture=HAZE
		dim.z_index=-1
		add_child(dim)
		dim.hide()
		soot.append(dim)
		var obj=Sprite2D.new()
		obj.texture=GHOSTS[j]
		obj.texture_filter=CanvasItem.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
		obj.z_index=-1
		obj.material=ShaderMaterial.new()
		obj.material.shader=SOUL_INK
		obj.material.set_shader_parameter("cell",Vector2(j%2,j>>1))
		obj.material.set_shader_parameter("gleam",Vector3(AURA[j].r,AURA[j].g,AURA[j].b))
		add_child(obj)
		souls.append(obj)
		obj.hide()
func manifest(j,at,wide,angle,face,x,lifespan,alpha):
	if x<=0 or x>=lifespan:return
	var f=x/lifespan
	var on=gate(0.,.192,.84,1.,f)
	var obj=souls[j]
	obj.show()
	obj.position=at
	obj.scale=Vector2(face,1.)*wide/obj.texture.get_width()
	obj.rotation=angle
	obj.modulate=Color(1.,1.,1.,on*minf(alpha+.065,1.))
	obj.material.set_shader_parameter("appear",st(0.,.32,f))
	obj.material.set_shader_parameter("disperse",1.18*st(.47,1.,f))
	obj.material.set_shader_parameter("pulse",gate(.22,.37,.44,.58,f))
	obj.material.set_shader_parameter("age",x)
	divinity(j,at,wide,angle,face,f)
	material_lights(j,at,wide,angle,face,f)
func beam_points(p,a,b,tip,begin=0.,end=1.,n=27):
	var pts=PackedVector2Array()
	for j in range(n+1):pts.append(p.bezier_interpolate(a,b,tip,lerpf(begin,end,j/float(n))))
	return pts
func brush(pts,width,c,a,bias=0.):
	if a<.009 or width<.15 or pts.size()<2:return
	var n=pts.size()
	var edge=PackedVector2Array()
	var aside=PackedVector2Array()
	for j in n:
		var v=pts[mini(j+1,n-1)]-pts[maxi(j-1,0)]
		var h=j/float(n-1)
		var u=pow(maxf(0.,sin(h*PI)),.78)*(.58+.37*h)
		var dr=v.normalized().orthogonal()*u*width
		edge.append(pts[j]+dr*(.6+bias))
		aside.append(pts[j]-dr*(.6-bias))
	# Use triangle strips via indexed triangles, even when trails fold over themselves.
	var col=PackedColorArray([ink(c,a)])
	var verts=PackedVector2Array()
	var tri=PackedInt32Array()
	for i in n:
		verts.append(edge[i])
		verts.append(aside[i])
		if i:
			var m=2*i
			tri.append_array(PackedInt32Array([m-2,m-1,m,m,m-1,m+1]))
	RenderingServer.canvas_item_add_triangle_array(get_canvas_item(),tri,verts,col)
func streamer(p,a,b,tip,w,c,hi,brightness,begin=0.,end=1.,inner=0.):
	if brightness<.015 or (end-begin)<.003:return
	var line=beam_points(p,a,b,tip,begin,end)
	brush(line,w*1.94,c,.16*brightness)
	brush(line,w,c,.94*brightness)
	brush(line,w*.41,hi,.90*brightness,inner)
	brush(line,w*.116,LIGHT,brightness,.21)
func paint_arc(p,r,stretch,rot,a0,len1,w,top,core,fac):
	if fac<=.01 or r<=2:return
	var v=PackedVector2Array()
	for j in 37:v.append(p+oval(r,a0+j/36.*len1,stretch).rotated(rot))
	brush(v,w*2.2,top,.113*fac)
	brush(v,w,top,.88*fac)
	brush(v,w*.34,core,.97*fac,.17)
	brush(v,w*.10,LIGHT,.98*fac,.27)
func leafshard(p,len1,breadth,rot,c,a,hi):
	if a<=.01 or len1<=1:return
	var dir=pol(1.,rot)
	var cross=dir.orthogonal()*breadth
	var u=p-dir*len1*.54
	var v=p+dir*len1*.46
	draw_colored_polygon(PackedVector2Array([u,p+cross,v,p-cross]),ink(c,a))
	draw_colored_polygon(PackedVector2Array([u+dir*len1*.18,p-cross*.61,v]),ink(hi,a*.89))
func dissolve(p,v,phase,c,hi,power,seed,n=17):
	if phase<=0. or phase>=1.:return
	for j in n:
		var r0=frac(j+seed+2.78)
		var q=sat((phase-.14*frac(j+seed))*1.19)
		var d=v.rotated((r0-.51)*1.84)
		var b=p+d*(30+frac(j+.38+seed)*245.)*power*fast_out(q)-D*(4.*q*(1.-q)*61.+q*17.)
		var a=gate(.01,.13,.48,1.,q)
		if j%5==0:star(b,37.*power,hi,a,4.*q)
		else:leafshard(b,7.+22.*r0,(1.2+r0*3.)*power,d.angle()+sin(11.*q+r0*4.),c,a,hi)
func band(p,r,y,angle,time,main,lit,a,spokes=12):
	if a<=.015:return
	for i in range(2):
		var theta=time*(.8 if i==0 else -.54)
		var rad=r*(1.-.19*i)
		ring(p,rad,y,ink(main,.63*a),4.6,angle,theta,TAU)
		ring(p,rad+2.2,y,ink(lit,.92*a),1.8,angle,theta,TAU)
		for j in range(3):
			paint_arc(p,rad+5.,y,angle,theta+j*2.094,1.29,6.,main,lit,a)
	for j in spokes:
		var theta=time*.8+j*TAU/spokes
		var pt=p+oval(r*.916,theta,y).rotated(angle)
		var tangent=oval(1.,theta,y).rotated(angle)
		leafshard(pt,r*(.125 if j%2 else .22)*tangent.length(),3.9,tangent.angle(),main,a,lit)
		if j%3==0:star(pt,32.,lit,a,angle+theta,1.5)
func sparkle_locus(p,l,ys,bright1,c):
	if bright1<.01:return
	for j in range(16):
		var theta=j*5.512+1.38*t
		var d=frac(j+2.6)
		var u1=fposmod(.58*t+d,1.)
		var point=p+oval(l*(.74+.35*frac(j+1.7)),theta,ys)-D*(60.*u1)
		var a=sin(u1*PI)*bright1
		leafshard(point,4.+d*16.,2.4,theta+1.,c,a,LIGHT)
		if j%4==1:star(point,30.,LIGHT,a,t*.61)
func sword_sky():
	var base=player-D*84.
	for k in 3:
		var age=t-CAST[k]
		if age<-.75 or age>1.38:continue
		var a=gate(-.71,-.36,.024,.43,age)
		var scale1=st(-.73,-.28,age)
		var radius=161.+54.*scale1+77.*fast_out((age-.018)/.46)
		var phase=.8*t+1.73*st(-.88,-.38,age)-.36*st(.03,.41,age)
		var p=base-D*9.
		var ell=.68 if k==2 else .581
		glow(p,511,267,JADE,.20*a)
		band(p,radius,ell,-.11,phase,JADE,LIGHT,.81*a)
		sparkle_locus(p,radius+22.,ell,a,SKY)
		if k==2 and age<.42:
			for i in 12:
				var phi=PI+.15+i*.257
				var pt=p+oval(radius+.86*57.,phi,ell).rotated(-.11)
				var d=Vector2(cos(phi),.94*sin(phi)).rotated(-.11).normalized()
				leafshard(pt,d.length()*99.*a,6.,d.angle(),SKY,.93*a,Color.WHITE)
				draw_line(pt-d*34,pt+d*63,ink(LIGHT,a),1.7,true)
				star(pt,27.,AQUA,a,d.angle())
		if k!=2:continue
		var u1=age+.53
		var y=st(.25,1.04,u1)
		var at=hero(CAST[k])+Vector2(-189.-116.*(1.-scale1),-187.)+Vector2(599.*y,-15.-93.*sin(y*PI))
		manifest(0,at,614.,-.076+y*.17,1,u1,1.41,.93)
		if age>-.12 and age<.73:
			var a2=gate(-.12,.11,.34,.73,age)
			var dest=spoint(2,1)
			var tail=hero(CAST[k])+Vector2(-381,-121)
			streamer(tail,tail+Vector2(490.,270.),dest-Vector2(381.,473.),dest,29.,JADE,AQUA,a2*.86,st(.12,.74,age)*.99,st(-.14,.43,age))
			dissolve(dest,R,u(age,.34,1.07),JADE,AQUA,1.4,53.6)
func sword_burst(p,f,k):
	if f>.49:return
	var dir=(p-hero(t)-Vector2(0,-92)).normalized()
	var val=1.-st(.045,.43,f)
	if val<.004:return
	var reach=98.+fast_out(f/.26)*113.
	var ray=beam_points(p-dir*reach*.47,p-dir*12.,p+dir*24.,p+dir*reach)
	brush(ray,23.*val,JADE,.73*val)
	brush(ray,9.8*val,LIGHT,.99*val)
	star(p,103.*val,AQUA,val,dir.angle(),1.6)
	if k%2==0:
		paint_arc(p+dir*49.*(1.-val),54.+45.*(1.-val),.44,dir.angle()+1.57,PI*1.15,2.47,10.,SKY,AQUA,val)
		dissolve(p,dir,f/.49,JADE,LIGHT,.61,k,7)
func board_fan():
	var a=gate(2.,2.53,6.57,6.92,t)
	if a<.005:return
	var start=player+Vector2(-65,8)
	var speed=sat((hero(t)-hero(t-.14)).length()/55.)
	var len1=237.+85.*speed
	for j in [-1,1]:
		var tail=start+Vector2(-len1,37.*sin(6.5*t+1.1*j)+j*28.)
		streamer(tail,tail+Vector2(114.,27.*sin(5.*t+j)),start+Vector2(-83.,34.*j),start,12.,JADE,AQUA,a*(.57+.31*speed))
	var cen=player+D*21.
	paint_arc(cen,133.,.29,-.05,-.22+1.76*t,3.83,10.,SKY,AQUA,a*.88)
	paint_arc(cen,133.,.29,-.05,4.1+1.76*t,1.53,5.,JADE,LIGHT,a*.96)


# Guard scales open from the forearms toward the attacker, with the rims struck first.
func ward(p,angle,x,k):
	var a=gate(-.335,-.142,.126,.417,x)
	if a<.01:return
	var hit=gate(-.02,.036,.09,.26,x)
	var n=pol(1.,angle)
	var v=n.orthogonal()
	var radius=(87.+14.*k)*(.5+.5*st(-.33,-.11,x))*(1.+.14*hit)
	var ctr=p+n*(37.-8.*hit)
	var bronze=Color("9a4c17")
	glow(ctr,radius*1.32,radius*2.91,AMBER,.47*a,angle)
	for i in range(-2,3):
		for j in range(-3,4):
			var dst=Vector2(i*.37,j*.27+(0.135 if i%2 else 0.))
			var len1=dst.length()
			if len1>1.:continue
			var op=a*st(-.31+len1*.112,-.174+len1*.112,x)
			if op<.01:continue
			var pts=PackedVector2Array()
			for h in 6:
				var d=dst+Vector2.from_angle(h*PI/3.)*Vector2(.239,.144)
				pts.append(ctr+(d.x*.41-.32*d.length_squared())*radius*n+v*d.y*radius)
			fill_scale(pts,op,hit,len1)
	for i in range(3):
		var len1=radius*(1.-.12*i)
		var speed=(.48+x)*(-1. if i%2==0 else 1.)
		var pt=ctr-n*(.14*radius)
		ring(pt,len1,.433,ink(bronze,.77*a),5.,angle+PI/2.)
		ring(pt,len1+2.,.435,ink(HI,a),2.25,angle+PI/2.)
		paint_arc(pt,len1+2.,.446,angle+PI/2.,speed,4.1,10.,AMBER,HI,a)
		paint_arc(pt,len1,.446,angle+PI/2.,speed+3.2,1.79,6.,AMBER,Color.WHITE,a)
		for j in 4:
			var theta=speed+PI/2.*j
			var d=pt+oval(len1,theta,.433).rotated(angle+PI/2.)
			star(d,48.,HI,a,angle+theta)
	var o=ctr-n*radius*1.138
	paint_arc(o,radius*1.29,1.,angle,-1.337,2.67,13.,bronze,Color("ffec90"),a)
	paint_arc(o,radius*1.38,1.,angle,-1.24,2.48,6.,GOLD,Color.WHITE,a)
	glow(ctr+n*24.,147.,95.,HI,a*(.4+hit*.56),angle)
	if x>0.:
		var q=fast_out(x/.39)
		star(ctr+n*24.,114.*(1.-q),Color.WHITE,a,angle-.3)
		paint_arc(o+n*34.*q,radius*(1.3+.61*q),1.,angle,-1.17,2.34,17.*(1.-q),GOLD,HI,a)
		dissolve(ctr+n*54.,n,x/.40,AMBER,HI,.67,k,14)
func fill_scale(pts,op,hit,edge):
	draw_colored_polygon(pts,ink(AMBER,op*(.11+hit*.21)))
	pts.append(pts[0])
	draw_polyline(pts,ink(HI,op*(.84-.22*edge)),2.22,true)
	draw_polyline(pts,ink(AMBER,op*.68),1.09,true)
func tiger_wind():
	var base=player-D*95.
	for j in 11:
		var age=t-PUNCH[j]
		if age<-.59 or age>.89:continue
		var strong=POW[j]
		var face=-1.33 if j==9 else -.131
		var a=gate(-.34,-.11,.042,.312,age)
		if strong>1.07:
			var f=st(-.49,-.13,age)
			var e=gate(-.47,-.16,.03,.46,age)
			var size=(126.+(1.-f)*50.+st(.01,.43,age)*83.)*(1.15 if j==10 else 1.)
			band(feet,size,.32,.0,-age*3.7,AMBER,HI,.86*e,8)
			paint_arc(base,size*.92,.91,face,PI*1.29-age*3.,3.69,23.,AMBER,HI,a*.84)
			sparkle_locus(base,182.,.57,a,AMBER)
		if j not in [6,10]:continue
		var u1=age+.525
		var r=st(-.19,.57,age)
		var p=hero(PUNCH[j])+Vector2(-310.+r*686.,-192.-86.*sin(r*PI))
		if j==6:p+=Vector2(-5.,18.)
		else:p+=Vector2(-55.,-31.)
		var width=541. if j==6 else 657.
		manifest(1,p,width,-.082+.173*r,1,u1,1.265,.96)
		var hit=point_g(j)
		var goal=hit+Vector2(342.,-95.)
		var arc=gate(-.15,.02,.33,.675,age)
		if arc>.01:
			var h=st(-.142,.47,age)
			streamer(hit+Vector2(-471.,-125.),hit+Vector2(-127.,-437.),hit+Vector2(142.,-313.),goal,26.,AMBER,LIGHT,arc,st(.054,.68,age),h)
			streamer(hit+Vector2(-296.,-69.),hit+Vector2(-164.,135.),hit+Vector2(280.,47.),goal+Vector2(72.,-158.),12.,GOLD,LIGHT,arc,st(.06,.65,age),h)
		if age>=0. and age<.67:
			dissolve(hit+Vector2(50,-67),R,age/.67,AMBER,LIGHT,1.94,j+3,24)
func fist_hit(at,x,force,j):
	if x<0. or x>.57:return
	var angle=-1.37 if j==9 else -.117
	var n=Vector2.from_angle(angle)
	var ratio=1.-st(.059,.53,x)
	var v=n.orthogonal()
	var sep=fast_out(x/.52)
	var rad=(88.+89.*sep)*force
	var c=at+n*rad*.64
	var bronze=Color("9c4d12")
	for side in [1.,-1.]:
		var a=at-n*64.+v*7.*side
		var tip=at+n*(123.+104.*sep)*force+v*(75.+18.*sep)*force*side
		streamer(a,a+n*87.+v*49.*side,tip-v*70.*side-n*62.,tip,18.*force,bronze,HI,.76*ratio,sep*.69,1.)
	paint_arc(at-n*rad*.12,rad*.86,.983,angle,-1.48,2.96,18.*force*ratio,bronze,LIGHT,.85*ratio)
	paint_arc(at+n*rad*.02,rad,.80,angle,-1.17,2.34,12.*force*ratio,AMBER,LIGHT,.73*ratio)
	var a=gate(-.01,.052,.18,.55,x)
	for h in range(14):
		var step1=frac(j*25+h*8+23.1)
		var dx=force*(78.+step1*228.)*sep
		var pt=at+n*dx+v*((frac(h+86.87)-.5)*251.*force*sep)+D*.37*dx*sep
		if h%3==0:
			leafshard(pt,(23.+step1*37.)*force,4.*force,angle-.2+step1,bronze,a,HI)
		else:
			var dir=(pt-at).normalized()
			draw_line(pt-dir*rad*.21*ratio,pt,ink(AMBER,a*.84),3.1*ratio,true)
			draw_line(pt-dir*rad*.253*ratio,pt,ink(LIGHT,a),1.75,true)
	if force>1.17:
		star(c,110.*ratio,LIGHT,ratio,angle,2.4)
		if j!=9:
			fissure(at+D*83.,x,137.*force)
			for i in 11:
				var f=sat((x-frac(i+.2)*.066)/(.29+frac(i+.09)*.189))
				if f<=0. or f>=1.:continue
				var pos=at+D*89.+Vector2(35.+(70.+177.*frac(i+.7))*fast_out(f),-(56.+frac(i*.13)*90.)*sin(f*3.14))*force
				var sz=(3.+frac(i+33.8)*7.)*force
				leafshard(pos,sz*1.87,sz*.54,8.*f+i,Color("54341d"),1.-f,HI)
				draw_line(pos+R*6.,pos+Vector2(21.,-4.),ink(GOLD,(1.-f)*.97),1.4,true)


# The two casters mark different spaces. The phoenix flares at arm height,
# while the ghost current binds ankles and carries paper charms on its rim.
func spirit_tide():
	for j in [1,4,6]:
		var tm=TIES[j]
		var age=t-tm
		if age<-.97 or age>.494:continue
		var u1=age+.96
		var c=st(.12,1.18,u1)
		var origin=body_at(ZHU,tm-.72)+Vector2(20.,-156.)
		var finish=body_at(LU if TARGS[j] else HUA,tm)+Vector2(19.,-108.)
		var pl=origin.lerp(finish,c)+Vector2(-97.,-116.*sin(PI*c))
		var a=gate(-.88,-.52,-.072,.36,age)
		var span=343. if j!=6 else 477.
		var theta=(finish-origin).angle()*.58-.22*cos(c*PI)
		manifest(3,pl,span,theta,1,u1,1.39,.91)
		sparkle_locus(pl,span*.39,.41,a*.81,SKY)
		if a>.01:
			for i in range(2):
				var tail=pl+Vector2(-266.,12.+33.*i)
				var high=17.*sin(t*8.+i)+21.*i
				var tip=pl+Vector2(51.,-3.-i*13.)
				streamer(tail,tail+Vector2(159.,95.+high),tip+Vector2(-95.,-82.+high),tip,8.-4.*i,SKY,AQUA,a*.92)
	for j in [2,5,7]:
		var tm=CUTS[j]
		var x=t-tm
		if x<-.76 or x>.82:continue
		var face=-1 if j==5 else 1
		var a=gate(-.59,-.24,.17,.58,x)
		var f=st(-.24,.45,x)
		var p=body_at(SUN,tm-.28).lerp(body_at(SUN,tm)+Vector2(34*face,0.),f)
		var width=(538. if j!=7 else 636.)
		var at=p+Vector2((-178.+320.*f)*face,-194.-56.*sin(f*PI))
		if j==2:at+=D*45.
		if j==5:at+=Vector2(121.,53.)
		if j==7:at+=Vector2(-18.,-17.)
		manifest(2,at,width,face*(-.16+.36*f),face,x+.67,1.334,.94)
		if a<=.01:continue
		var b=at+Vector2(131.*face,10.)
		for h in range(3):
			var tip=at+Vector2((-width*.61-33.*h)*face,68.+37.*h)
			var move=57.*cos(6.*t+h)
			streamer(tip,tip+Vector2(178.*face,-121.-36.*h),b+Vector2(-183.*face,151.+move+28.*h),b,11.+3.*h,VERM,Color("ffc748"),a*(.79-.095*h))
		sparkle_locus(at,width*.49,.35,.90*a,FIRE)
func plume(at,v,w,a):
	if a<=.005:return
	var n=v.orthogonal()
	var tip=at+v*w
	var middle=at+v*w*.56-n*w*.17
	var back=at-n*w*.09
	var hot=Color("ffbd4c")
	streamer(back,middle-n*w*.11,middle+v*w*.24,tip,w*.206,VERM,hot,a)
	draw_line(middle,tip,ink(LIGHT,.83*a),1.1,true)
func crimson_cut(i,src,dest,age,direct):
	if age<-.354 or age>.59:return
	var beta=gate(-.272,-.093,.035,.39,age)
	var face=R*direct
	var n=face.orthogonal()
	var mag=1.33 if i==7 else (1.11 if i==5 else .87)
	var start=src-face*83.
	var tip=dest+face*84.-D*169.*mag
	var middle=dest+face*108.-D*25.*mag
	var u1=st(-.302,.066,age)
	var a=gate(-.191,-.014,.107,.48,age)
	var theta=(-.95 if direct>0 else 4.)+1.33*st(-.16,.22,age)*direct
	var main=Color("951923")
	var flare=Color("ffa741")
	if beta>.002:
		var base=src+Vector2(16.*direct,50.)
		streamer(start,base+Vector2(124.*direct,-54.),middle+D*196.*mag,tip,38.*mag,main,flare,beta,st(-.023,.4,age)*.92,u1)
		streamer(start-D*41.,src-D*111.,middle+D*209.*mag,tip+Vector2(111.*direct,-18.),13.*mag,VERM,LIGHT,beta*.91,st(.015,.433,age),u1)
	if a>.005:
		var bend=dest-face*46.+D*2.
		var radius=120.*mag+68.*st(.01,.42,age)
		var angle=0. if direct==1 else PI
		paint_arc(bend,radius,.833,angle-.40*direct,theta-.9 if direct>0 else -.76+theta-3.2,2.77,31.*mag,main,flare,a)
		paint_arc(bend,radius+13.,.903,angle-.17*direct,-.537-2.02*st(-.075,.353,age),2.86,17.*mag,VERM,HI,a)
		for j in range(7):
			var phi=(-1.65+j*.476)*direct+(0. if direct>0 else PI)
			var off=pol(radius*(.88+frac(j+.98)*.56),phi)
			var dir=pol(1.,phi-.73*direct)
			var point=bend+off*(.49+.64*st(-.11,.435,age))
			plume(point,dir,(41.+frac(13.7+j)*80.)*mag,a)
			star(point,32.*mag,HI,.91*a,dir.angle())
	if age>=0.:
		dissolve(dest,face,age/.54,VERM,HI,mag,i+8.,18)
func charm(p,theta,a,flip):
	var y=Vector2.from_angle(theta)
	var x=y.orthogonal()
	var h=29.*y
	var b=9.3*x
	var c=Color("125d60")
	draw_colored_polygon(PackedVector2Array([p-h-b,p-h+b,p+h+b,p+h-b]),ink(c,a*.88))
	draw_polyline(PackedVector2Array([p-h-b,p-h+b,p+h+b,p+h-b,p-h-b]),ink(AQUA,a),1.49,true)
	var g=[p-h*.76-x*5.,p-h*.76+x*5.,p-h*.59,p-h*.42-x*5.,p-h*.42+x*4.,p+x*4.+y*4.,p-x*4.,p-x*4.+y*13.,p+x*5.+y*7.,p+x*2.+y*18.]
	draw_polyline(PackedVector2Array(g),ink(LIGHT,a),1.8,true)
	draw_line(p-h*.54,p+h*.88,ink(HI,a),1.25,true)
	if flip:star(p-h,36.,AQUA,.89*a,theta)
func underworld():
	var peacock=Color("0c5c67")
	for j in TIES.size():
		var age=t-TIES[j]
		if age<-.84 or age>.938:continue
		var power=1.13 if j in [1,5,6,8] else .92
		var po=body_at(ZHU,t)+Vector2(65.,-103.)
		var a=gate(-.82,-.59,-.42,-.15,age)
		if a>.02:
			var center=po+Vector2(-59.,-19.)
			paint_arc(center,116.*power,.91,.09,age*5.,3.58,19.,peacock,AQUA,a)
			paint_arc(center,129.*power,.89,.09,age*5.+2.69,2.16,12.,JADE,LIGHT,a)
			glow(po,171.,120.,JADE,a*.47)
			for i in 3:
				var theta=age*2.2+i*TAU/3.
				charm(center+oval(117.*power,theta,.89),theta+.68,a,true)
		var path=LU if TARGS[j] else HUA
		var pt=along(path,t)
		if age<-.248:continue
		var f=gate(-.247,-.063,.27,.822,age)
		var r=(107.+63.*st(-.278,.092,age))*(1.-.31*st(.21,.784,age))*power
		band(pt,r,.304,.0,-age*3.1,peacock,AQUA,f,8)
		glow(pt,315.,116.,JADE,.54*f)
		for i in 7:
			var theta=2.8*age+TAU*i/7.
			var on=gate(-.158,.034,.25,.716,age)
			var pos=pt+oval(r*.886,theta,.34)
			var d=frac(j*7.+i+48.)
			var e=pos-D*(52.+113.*d+38.*age)
			if on<.023:continue
			streamer(pos,pos-D*41.,e+D*27.+R*19.*cos(4.9*t+i),e,11.,JADE,AQUA,on*.85)
			charm(e,PI/2.+.36*cos(theta),on,i%3==0)
func spectral_head(at,ang,a):
	glow(at,158.,68.,JADE,.83*a,ang)
	for j in range(3):
		var b=at-pol(106.-21.*j,ang)+D*(j-1)*21.
		var v=pol(1.,ang)
		streamer(b,b+v*34.-D*44.,at-v*31.+D*26.,at+v*45.,28.-5.*j,Color("13666a"),AQUA,.88*a)
	leafshard(at,97.,12.,ang,JADE,a,Color.WHITE)
	star(at,72.,AQUA,a,ang,1.39)
func enemy_swipe(at,src,x,who,index):
	var a=gate(-.24,-.065,.03,.403,x)
	if a<.006:return
	var top=Color("401848") if who else Color("67211f")
	var glow1=Color("ce8aff") if who else Color("ff9251")
	var step1=st(-.22,.032,x)
	var v=st(-.084,.417,x)
	var center=at+R*(29.+v*39.)
	var rad=172.+75.*v
	var upper=Vector2(-27.,-185.) if who else Vector2(-121.,-106.)
	var aim=center+upper
	if who:
		streamer(src-D*68.,center+Vector2(-131.,206.),center-Vector2(387.,49.),aim,42.,top,glow1,a,v*.72,step1)
		paint_arc(center,rad,.41,-.37,.22+2.9*v,3.48,27.,top,glow1,a)
		paint_arc(center,rad+13.,.49,-.38,.42+2.82*v,2.87,8.,INDIGO,Color.WHITE,.92*a)
		for i in 5:
			var pt=center+oval(rad,.29+i*.55+2.9*v,.41).rotated(-.37)
			leafshard(pt,68.,6.,-.27,top,a,glow1)
	else:
		paint_arc(center,rad,.68,-.41,.34+v*2.,2.97,34.,top,glow1,a)
		dissolve(at,-R,x/.45,top,glow1,1.,index)


# A cut-corner margin under the controls, in the same inks as the court.
func trim_poly(p,v,w,h,main):
	var pts=PackedVector2Array()
	for a in [Vector2(0,8),Vector2(8,0),Vector2(w-17.,0),Vector2(w,17),Vector2(w,h-8),Vector2(w-8,h),Vector2(8,h),Vector2(0,h-8)]:
		pts.append(p+a*v)
	draw_colored_polygon(pts,ink(PAPER,.49))
	pts.append(pts[0])
	draw_polyline(pts,ink(main,.26),1.35,true)
	var a=p+Vector2(w,0.)*v
	var c=Color("9e712f")
	for pt in [a]:
		draw_polyline(PackedVector2Array([pt-R*52.*v.x+D*6.,pt-R*23.*v.x+D*6.,pt-R*6.*v.x+D*23.,pt-R*6.*v.x+D*39.]),ink(c,.62),1.56,true)
		draw_colored_polygon(PackedVector2Array([pt+Vector2(-21.,9.)*v,pt+Vector2(-13.,19.)*v,pt+Vector2(-21.,26.)*v,pt+Vector2(-27.,19.)*v]),ink(c,.55))
		draw_circle(pt+Vector2(-20.,18.)*v,2.6,PALE_UI)
const PALE_UI=Color("fff6d9")
func hud_mat():
	var col=[BLUEGREEN,BLUEGREEN,Color("996031"),INDIGO][chapter]
	if chapter==0 or (chapter==3 and t>18.24):return
	trim_poly(Vector2(31,792),Vector2.ONE,253.,79. if chapter!=3 else 58.,col)
	if chapter<=2:
		trim_poly(Vector2(1571,802),Vector2(-1,1),174.,53.,col)
	elif t>.2:trim_poly(Vector2(1571,796),Vector2(-1,1),252.,49.,col)
func edge_jewel(p,side,c):
	var s=Vector2(side,1)
	var v=PackedVector2Array([p+Vector2(0,-10)*s,p+Vector2(11,0)*s,p+Vector2(0,10)*s,p+Vector2(-10,0)*s])
	draw_colored_polygon(v,ink(PALE_UI,.98))
	v.append(v[0])
	draw_polyline(v,ink(AO,.82),1.64,true)
	draw_colored_polygon(PackedVector2Array([p-D*6.,p+R*6.,p+D*6.,p-R*6.]),c)
	draw_line(p+R*11.*side,p+R*25.*side,ink(AO,.78),1.48,true)
func emboss(p,w,col):
	var a=p+D*4.-R*3.
	for y in [-7.,7.]:
		draw_line(a+D*y,a+D*y+R*w,ink(AO,.63),1.25,true)
	edge_jewel(a,-1.,col)
	edge_jewel(a+R*w,1.,col)
	for side in [-1.,1.]:
		var o=a+R*w*.5-D*34.
		draw_line(o+R*side*52.,o+R*side*113.,ink(AO,.72),1.4,true)
		draw_line(o+R*side*56.-D*5.,o+R*side*78.-D*5.,ink(AO,.66),1.33,true)
		draw_colored_polygon(PackedVector2Array([o+R*side*95.-D*5.,o+R*side*103.,o+R*side*95.+D*5.,o+R*side*87.]),ink(AO,.79))


# Secondary effects. The four families are different in silhouette as well as cadence.
const VOLT=Color("007b88")
const THUNDER=Color("6fffff")
const WARM=Color("ffc743")
const SCARLET=Color("da2413")
const MOON=Color("707beb")
const NITE=Color("433777")
func flash_segment(pts,col,inner,width,a):
	if a<.01 or pts.size()<2:return
	draw_polyline(pts,ink(col,.21*a),width*4.7,true)
	draw_polyline(pts,ink(col,.37*a),width*2.14,true)
	draw_polyline(pts,ink(col,a),width,true)
	draw_polyline(pts,ink(inner,a),width*.59,true)
	draw_polyline(pts,ink(Color.WHITE,a),width*.285,true)
func charge_spark(p,sz,a,main,core,angle):
	if a<=.007:return
	glow(p,sz*2.35,sz*1.92,main,.64*a)
	glow(p,sz*.97,sz*.68,core,.86*a)
	star(p,sz*1.28,core,a,angle,1.74)
	star(p,sz,Color.WHITE,a,angle+1.24)
	var v=pol(sz*.85,angle)
	var n=v.orthogonal()
	draw_line(p-v,p+v,ink(main,.75*a),2.5,true)
	draw_line(p-v*.76,p+v*.75,ink(Color.WHITE,a),1.8,true)
	leafshard(p,sz*.87,sz*.063,angle+PI*.5,core,a,Color.WHITE)
	draw_circle(p,sz*.062,ink(Color.WHITE,a))
func jagged(p,c,q,seed,amp,n):
	var chain=PackedVector2Array([p])
	var norm=(q-p).normalized().orthogonal()
	for i in range(1,n):
		var x=float(i)/n
		var vary=(frac(seed+float(i)*4.12)-.5)*1.37
		var hop=(frac(seed+i+.4)-.5)/n*.5
		var d=(vary+.36*sin(seed+i*2.28))*amp*pow(sin(PI*x),.47)
		chain.append(quad(p,c,q,x+hop)+norm*d)
	chain.append(q)
	return chain
func arc_tree(p,c,q,width,a,seed,n=16):
	if a<.02:return
	var ribbon=jagged(p,c,q,seed,19.*width/6.3,n)
	for j in [3,8,12]:
		if j>=n:continue
		var b=ribbon[j]
		var v=(q-p).normalized().rotated((-1 if j%2==0 else 1)*(.55+.41*frac(seed+j)))
		var dest=b+v*(56.+64.*frac(seed+j+70.))
		var path=jagged(b,b.lerp(dest,.5)-v.orthogonal()*12.,dest,seed+j,10.,7)
		flash_segment(path,VOLT,THUNDER,2.6,a*.91)
		if j==8:
			var x=path[2]
			flash_segment(jagged(x,x+v*13.,x+v.rotated(.97)*41.,seed+112.,6.,5),VOLT,AQUA,1.7,a*.76)
	flash_segment(ribbon,VOLT,THUNDER,width,a)
	charge_spark(ribbon[mini(7,n)],41.,a,JADE,THUNDER,(q-p).angle()-.36)
func lightning_chorus(p,s,rot,x,a):
	var tick1=int(x*14.)
	var sparkle=sin(37.*x)*.5+.5
	var size=s/614.
	var horn=p+Vector2(26.,-188.).rotated(rot)*size
	var jaw=p+Vector2(284.,-40.).rotated(rot)*size
	var tail=p+Vector2(-195.,108.).rotated(rot)*size
	var head=hero(CAST[2])
	var left=p+Vector2(-322.,-31.)
	var q=p+Vector2(-187.,-159.)
	var e=gate(.08,.21,.47,.64,x)
	var flash=1.-st(.0,.47,fposmod(x*8.2,.87))
	arc_tree(left+Vector2(-74,36),q-D*181.,horn,6.8,a*(.67+.27*flash),tick1+122.,24)
	arc_tree(tail-R*54.,left+Vector2(-129.,-116.),q,4.2,a*(.35+.43*sparkle),tick1+47.,15)
	arc_tree(horn+Vector2(-76.,-25.),p+Vector2(285.,-234.),jaw,5.6,a*(.59+.27*sparkle),tick1+82.)
	charge_spark(horn,62.+44.*flash,a,JADE,THUNDER,-.61)
	charge_spark(jaw+Vector2(12.,3.),49.+sparkle*35.,a,JADE,THUNDER,.19)
	for j in 3:
		var h=(x-.39-j*.042)
		var u1=st(.0,.15,h)
		var b=spoint(2,j)
		var center=jaw.lerp(b,.48)+Vector2(102.+j*19.,-55.+j*32.)
		var c=quad(jaw,center,b,u1)
		if h>0. and h<.32:
			var f=gate(.0,.062,.184,.31,h)*a
			arc_tree(jaw,jaw.lerp(center,u1),c,7.-j*.69,f,tick1+8.*j+2.,17)
			charge_spark(c,68.,f,VOLT,THUNDER,-.32)
	if x>.159 and x<.57:
		var f=gate(.159,.25,.42,.57,x)
		for j in range(4):
			var pos=blade(t,j)
			var d=blade(t,(j+1)%6)
			var trans=pos.lerp(d,.54)-D*32.
			arc_tree(pos,trans,d,3.39,f*(.71+.26*sparkle),tick1+j*54.,9)
	for j in 23:
		var phi=TAU*frac(54.19+j)+x*1.13
		var off=oval(s*(.49+frac(j+28.)*.23),phi,.66)
		var b=p+off
		var f=pow(.5+.5*sin(j*53.+x*28.),2.)*a
		if j%4==0:charge_spark(b,46.+19.*frac(j),f,VOLT,THUNDER,phi)
		else:leafshard(b,22.+14.*f,3.83,phi-.57,VOLT,f,THUNDER)
func sun_hammer(p,width,rot,x,a):
	var k=6 if t<8. else 10
	var pow1=width/585.
	var pt=point_g(k)
	var shoulder=p+Vector2(45.,-71.).rotated(rot)*pow1
	var paw=p+Vector2(269.,46.).rotated(rot)*pow1
	var cycle=st(.19,.54,x)
	var dist=fast_out((x-.41)/.4)
	var burst=gate(.32,.421,.54,.76,x)
	var anchor=paw.lerp(pt,st(.10,.41,x)) + R*dist*229.
	var main=Color("b45e0e")
	var warm=Color("ffda65")
	for j in 2:
		var r=(140.-j*45.+dist*(102.+56.*j))*pow1
		var at=paw+Vector2(102.-41.*j+dist*48.,-27.+j*18.)
		var angle=PI/2.-.232+.067*j
		paint_arc(at,r,.36,angle,4.82-x*2.,5.44,21.-7.*j,main,HI,a)
		ring(at,r+5.,.366,ink(warm,a*.98),4.,angle)
		ring(at,r-4.,.363,ink(LIGHT,a),2.6,angle,.7*x,4.41)
		for n in range(4):
			var phi=n*1.57+3.*x+j
			var here=at+oval(r,phi,.36).rotated(angle)
			charge_spark(here,29.+14.*sin(n+4.*x),a,AMBER,LIGHT,phi)
	var u1=gate(.12,.27,.49,.71,x)
	for j in [0,2]:
		var q=shoulder+Vector2(-295.-58.*j,-152.+31.*j)
		var tip=paw+Vector2(97.+24.*j,-129.+17.*j)
		streamer(q,q+Vector2(92.,-119.),tip+Vector2(-181.,-160.),tip,14.-2.2*j,main,WARM,u1*.86,.42*dist,st(.09,.37,x))
		charge_spark(tip,28.,a*.93,GOLD,HI,-.37)
	for j in 28:
		var phase=fposmod(x*1.94+frac(j*5.82),1.)
		var theta=frac(j+21.01)*PI*1.57+PI*.4
		var dir=Vector2.from_angle(theta)
		var root=p+oval(width*.39,theta,.61)
		var dist1=56.+148.*frac(j+11.732)
		var pos=root+dir*dist1*phase+D*64.*phase*phase
		var size=(7.+frac(j+.37)*13.)*pow1
		var f=a*gate(.01,.21,.56,.99,phase)
		leafshard(pos,size*2.1,size*.32,theta+phase*3.4,Color("965415"),f,WARM)
		if j%3==0:
			charge_spark(pos,size*2.55,f,AMBER,HI,theta)
	if burst>.008:
		for i in range(19):
			var angle=(frac(i+1.63)-.5)*2.5
			var n=pol(1.,angle)
			var size=(109.+211.*frac(21.75+i))*pow1
			var end=pt+n*size*(.43+dist)
			var late=pt+n*size*dist
			leafshard(end.lerp(late,.5),end.distance_to(late),3.5*(i%4+1),angle,AMBER,burst,HI)
		charge_spark(pt,154.*pow1,burst,GOLD,HI,-.13)


func flaming_quill(p,v,h,a):
	if a<.01:return
	var n=v.orthogonal()
	var tail=p-v*h*.6
	var end=p+v*h*.53
	var control1=p-v*h*.31+n*h*.31
	var control2=p+v*h*.27+n*h*.13
	glow(p,1.5*h,h*.8,SCARLET,.74*a,v.angle())
	streamer(tail,control1,control2,end,h*.29,SCARLET,WARM,a)
	for j in range(3):
		var f=.24+.14*j
		var point=tail.bezier_interpolate(control1,control2,end,f)
		draw_line(point,point-v*h*.19+n*h*.12,ink(Color("ff7531"),a),1.73,true)
		draw_line(point,point-v*h*.11-n*h*.13,ink(SCARLET,a),2.1,true)
	star(p+v*.15*h,h*.49,LIGHT,a,v.angle())
func firebirds(p,width,rot,signx,x,a):
	var w=width/586.
	var flare=gate(.21,.43,.55,.80,x)
	var beak=p+Vector2(signx*width*.481,width*.039).rotated(rot)
	for k in [-1,1]:
		var phase=x if k==-1 else x-.067
		var start=p+Vector2(-width*.748*signx,k*117.*w)
		var high=p+Vector2(-167.*signx,k*w*393.)
		var low=p+Vector2(401.*signx,k*w*232.)
		var tip=p+Vector2(signx*width*.523,15.+k*32.)
		var q=st(.04,.567,phase)
		var tail=st(.275,.821,phase)*.996
		var end=start.bezier_interpolate(high,low,tip,q)
		streamer(start,high,low,tip,w*35.,VERM,Color("ff9a1c"),a*.95,tail,q)
		streamer(start+D*36.,high+D*22.,low+D*17.,tip-D*11.,w*10.,FIRE,HI,a*.99,tail,q)
		charge_spark(end,57.*w,a,FIRE,HI,-k*.46)
		for j in 17:
			var r=frac(j+.5*k+87.)
			var pos=lerpf(tail,q,r)
			var pt=start.bezier_interpolate(high,low,tip,pos)
			var theta=pos*PI
			var bend=Vector2(-signx*sin(theta)*45.,k*cos(theta)*48.-19.)*sin(theta)*cos(12.*x+11.*j)
			var len1=(16.+32.*frac(j+.39))*w
			var h=pt+bend
			var opacity=(.58+.34*sin(t*12.+j))*a
			if j%3==1:leafshard(h,len1,5.26,-.62*k,SCARLET,opacity,HI)
			else:star(h,len1,HI,opacity,t)
	for j in range(20):
		var q=fposmod(x*1.33+frac(j+21.15),1.)
		var d=frac(j+3.82)
		var angle=TAU*d
		var u1=oval(width*(.44+.23*frac(j+31.1)),angle,.564)
		var f=gate(.01,.25,.66,1.,q)*a
		var at=p+u1+Vector2(-signx*(59.+37.*sin(9.*q+j))*q,92.-218.*q)
		if j%2==0:flaming_quill(at,pol(1.,-2.69+.85*sin(6.*q+j)),(46.+34.*d)*w,f)
		else:charge_spark(at,15.+21.*d,f,SCARLET,WARM,angle+.4)
	if flare>.002:
		charge_spark(beak,82.*w,flare,SCARLET,LIGHT,-.06)
		glow(beak,252.,41.,WARM,flare*.58,-.02)
func spirit_candle(pt,size,alpha,seed):
	if alpha<.01:return
	var phase=clock*8.1+seed
	var c=pt-D*size
	var tip=pt-D*size*2.6+R*size*.63*cos(phase+2.)
	glow(pt,size*5.71,size*5.12,NITE,alpha*.78)
	glow(pt,size*4.87,size*4.8,MOON,alpha*.98)
	disc(pt,size*.64,1.18,ink(NITE,alpha))
	disc(pt,size*.49,1.09,ink(Color("4d99ff"),alpha))
	var a=pt+D*size*.59
	streamer(a,c+R*size*.59,c-R*size*.95,tip,size*1.06,Color("4054c7"),Color("80e5ff"),alpha)
	streamer(pt+R*size*.14,c-R*size*1.31,c+R*size*.79,tip-D*size*.94,size*.54,MOON,Color("caedff"),alpha*.74)
	glow(pt,size*1.98,size*2.35,AQUA,alpha)
	disc(pt,size*.22,1.6,ink(Color.WHITE,alpha))
	star(pt,size*1.91,Color.WHITE,alpha,-.11,2.2)
func lunary(p,width,rot,x,a):
	var size=width/426.
	var feather=Color("bfedff")
	var r=153.*size
	var moon1=p+Vector2(-25.,-21.)*size
	var tilt=.11-.62*x
	var u1=gate(.12,.32,.63,.871,x)
	paint_arc(moon1,r,1.,tilt,PI*.46,3.26,49.*size,NITE,feather,a*.92)
	paint_arc(moon1,r-3.,1.,tilt,PI*.51,3.09,29.*size,MOON,Color.WHITE,a)
	ring(moon1,r*1.04,1.,ink(feather,a*.9),2.22,tilt,PI*.376,3.67)
	ring(moon1,r*1.107,1.,ink(NITE,a*.66),1.66,tilt,PI*.37,3.63)
	glow(moon1+pol(r,4.5+tilt),188.,67.,MOON,a*.72,tilt-.35)
	charge_spark(moon1+pol(r,4.36+tilt),39.*size,a,MOON,Color.WHITE,tilt-.69)
	var origin=p+Vector2(49.,19.)
	for j in range(5):
		var phi=TAU/5.*j+1.12*x+.39
		var off=oval(width*(.707+.03*sin(clock*4.73+j)),phi,.58).rotated(-.118)
		var pt=origin+off+D*14.*sin(t*4.78+j)
		var prev=origin+oval(width*.706,phi-1.06,.58).rotated(-.118)
		var middle=origin+oval(width*.706,phi-.514,.58).rotated(-.118)
		streamer(prev,prev.lerp(middle,.92)-D*46.,middle+Vector2(35.,48.),pt,12.*size,NITE,Color("8cbeff"),a*.92)
		streamer(prev+D*11.,prev.lerp(middle,.79)-D*32.,middle+Vector2(0.,24.),pt,5.,MOON,Color.WHITE,a*.92)
		spirit_candle(pt,(17.+5.*sin(phi+t*4.))*size,a,j*2.9)
		var spot=prev.lerp(middle,.43)
		leafshard(spot,27.*size,5.3*size,phi,NITE,a,feather)
		if j in [1,2,4]:
			for i in range(4):
				var b=pt+Vector2(-32.+49.*cos(7.*i+t),-35.-i*14.)
				star(b,27.+12.*sin(i+t*3.),Color.WHITE,a,t)
				draw_circle(b,2.82,ink(MOON,a))
	var beak=p+Vector2(202.,10.).rotated(rot)*size
	charge_spark(beak,46.*size,u1,MOON,feather,.0)
func divinity(j,at,w,rot,dir,x):
	var a=gate(.037,.257,.612,.901,x)
	if a<.01:return
	var dark=[Color("0c535d"),Color("6e3415"),Color("84202a"),Color("262957")][j]
	var dim=soot[j]
	dim.show()
	dim.position=at
	dim.scale=Vector2(2.36,1.63)*w/HAZE.get_width()
	dim.modulate=ink(dark,a*[.52,.44,.48,.72][j])
	if j==0:lightning_chorus(at,w,rot,x,a*.90)
	elif j==1:sun_hammer(at,w,rot,x,a*.94)
	elif j==2:firebirds(at,w,rot,dir,x,a)
	else:lunary(at,w,rot,x,a)


func material_lights(j,p,w,rot,face,f):
	var a=gate(.07,.31,.52,.78,f)
	if a<=.005:return
	var u1=[Vector2(.302,-.142),Vector2(.213,-.16),Vector2(.429,.018),Vector2(.368,.008)][j]
	var pt=p+(u1*Vector2(face,1.)*w).rotated(rot)
	var hue=[Color("ffca56"),Color("99dfff"),Color("ffbd5a"),Color("bae8ff")][j]
	glow(pt,w*.053,w*.036,hue,.55*a,rot)
	star(pt,w*.03,hue,.86*a,-.21,1.39)
	if j==0:
		var tail=p+Vector2(-.44,.215).rotated(rot)*w
		var tip=p+Vector2(.335,.158).rotated(rot)*w
		streamer(tail-R*(w*.18),tail-D*w*.16,p+Vector2(.03,.535)*w,tip,w*.039,SKY,THUNDER,a*.88)
	elif j==1:
		var start=p+Vector2(-.6,.213).rotated(rot)*w
		var dest=p+Vector2(.418,.1).rotated(rot)*w
		streamer(start,start-D*w*.219,dest+D*w*.111,dest,w*.022,AMBER,LIGHT,a*.87)
	elif j==2:
		var q=p+Vector2(-.19*face,-.21).rotated(rot)*w
		for h in range(14):
			var u2=frac(h+.735)
			var pos=q+Vector2((-u2*.21+.034*cos(f*7.+h))*face,.3*u2-.146)*w
			var b=gate(.0,.22,.63,1.,fposmod(f*2.6+u2,1.))
			if b>.05:
				glow(pos,w*.07,w*.057,FIRE,a*b)
				star(pos,w*.047,HI,a*b,rot,1.46)
				disc(pos,w*.0038*b,.72,ink(LIGHT,a))
	elif j==3:
		var left=p+Vector2(-w*.32,-w*.18).rotated(rot)
		glow(left,w*.37,w*.19,MOON,a*.53,rot+.63)


func reflections():
	var fps=[]
	if chapter==1:fps=[[CAST[2]+.205,feet+R*71.,0]]
	elif chapter==2:fps=[[PUNCH[6]+.04,feet+R*121.,1],[PUNCH[10]+.06,feet+R*121.,1]]
	elif chapter==3:
		for i in [2,5,7]:fps.append([CUTS[i]-.09,along(SUN,t),2])
		for i in [1,4,6]:fps.append([TIES[i]-.29,along(ZHU,t).lerp(along(LU if TARGS[i] else HUA,t),.42),3])
	for ev in fps:
		var x=t-ev[0]
		if absf(x)>.72:continue
		var kind=ev[2]
		var color=[Color("31e5db"),Color("ffb044"),Color("ff6743"),Color("9390ff")][kind]
		var loc=ev[1]
		var f=gate(-.71,-.23,.06,.58,x)
		var pulse=gate(-.10,.01,.09,.28,x)
		glow(loc,936.,359.,color,.23*f+.115*pulse)
		glow(loc,370.,97.,LIGHT,.36*f+.14*pulse)
		if kind==0:
			for j in 25:
				var a=frac(j+55.317)
				var b=frac(j+311.742)
				var p=loc+Vector2((a-.49)*514.,24.+b*122.)
				var len1=(8.+62.*b)*(.46+.41*sin(clock*9.+43.*a))
				draw_line(p,p+R*len1,ink(AQUA,f*.73),2.45,true)
				draw_line(p+R*(.28*len1),p+R*(.91*len1),ink(Color.WHITE,f*.86),1.18,true)

