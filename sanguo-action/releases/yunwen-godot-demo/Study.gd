extends "res://Duet.gd"
# Four illustration-scale plates and the same effects at half speed.
var plates=[Vector2(412.,226.),Vector2(1205.,222.),Vector2(433.,665.),Vector2(1213.,669.)]
var sz=[537.,550.,539.,508.]
var illum=[Color("84fefb"),Color("ffda8d"),Color("ffa270"),Color("cfdeff")]
var dims=[Color("0c4656"),Color("805121"),Color("7d271c"),Color("343785")]
var sheet=false
var bg=ColorRect.new()
func _ready():
	texture_filter=CanvasItem.TEXTURE_FILTER_LINEAR
	bg.size=SIZ
	bg.z_index=-3
	add_child(bg)
	bg.material=ShaderMaterial.new()
	bg.material.shader=preload("res://inkpaper.gdshader")
	init_souls()
	for q in souls:q.material.set_shader_parameter("study",true)
	var opt=OS.get_cmdline_user_args()
	sheet=opt.has("sheet")
	if opt.has("ultra"):get_window().size=Vector2i(3840,2160)
	scenery.free()
	court.free()
func _process(_d):
	if tick==1 and sheet:
		var dst=ProjectSettings.globalize_path("user://plate.png")
		get_viewport().get_texture().get_image().save_png(dst)
		get_tree().quit()
		return
	clock=fposmod(tick/24.,6.) if OS.has_feature("movie") or OS.get_cmdline_user_args().has("fx") else fposmod(Time.get_ticks_msec()/1000.,6.)
	t=clock*.5
	if sheet:t=1.376;clock=t*2.
	tick+=1
	queue_redraw()
func _draw():
	for j in 4:
		var p=plates[j]
		var w=sz[j]
		var c=illum[j]
		var a=1. if sheet else gate(0.,.44,5.34,6.,clock)
		var pulse0=.4+.6*pow(.5+.5*sin(4.71*t+j*.012),3.)
		var obj=souls[j]
		obj.show()
		obj.modulate=Color(1.,1.,1.,a)
		obj.position=p
		obj.scale=Vector2.ONE*w/obj.texture.get_width()
		obj.material.set_shader_parameter("age",clock*.67)
		obj.material.set_shader_parameter("appear",1. if sheet else st(0.,.853,clock))
		obj.material.set_shader_parameter("disperse",.0 if sheet else 1.19*st(5.,6.,clock))
		obj.material.set_shader_parameter("pulse",pulse0*.26)
		var v=soot[j]
		v.show()
		v.position=p
		v.scale=Vector2(1.498,1.03)*w/HAZE.get_width()
		v.modulate=ink(c,.29*a)
		motes(p,j,a)
		if j==0:dragon_plate(p,w,a)
		elif j==1:tiger_plate(p,w,a)
		elif j==2:fire_plate(p,w,a)
		else:crane_plate(p,w,a)
		insignia(j)
	draw_line(Vector2(0,450),Vector2(1600,450),Color("907658"),1.17,true)
	draw_line(Vector2(800,0),Vector2(800,900),Color("907658"),1.17,true)
	draw_line(Vector2(0,449),Vector2(1600,449),ink(INK,.88),1.,true)
	draw_line(Vector2(799,0),Vector2(799,900),ink(INK,.88),1.,true)
func motes(p,j,a):
	for i in 93:
		var phi=i*3.551+j*7.285
		var delta=fposmod(frac(i+.79+j*17.)+t*.356,1.)
		var dif=oval(183.+177.*frac(i+2.79),phi+delta*.069,.522)
		var base=p+dif
		if j==2:base.y-=38.*(delta-.3)
		var v=gate(.02,.30,.64,1.,delta)
		var sz1=.29+1.12*frac(i+.19)
		draw_circle(base,sz1,ink(illum[j],a*v*(.21+.57*frac(i+42.9))))
		if i%12==4:star(base,10.*sz1,illum[j],v*a,phi+t)
func insignia(j):
	var origin=Vector2(800*(j%2),450*(j/2))
	var c=illum[j]
	var p=origin+Vector2(41.,40.)
	var aa=Vector2(13,13)
	var pts=PackedVector2Array([p-R*16.,p-D*16.,p+R*16.,p+D*16.,p-R*16.])
	draw_polyline(pts,ink(c,.70),1.,true)
	draw_colored_polygon(PackedVector2Array([p-R*10.,p-D*10.,p+R*10.,p+D*10.]),ink(dims[j],.96))
	draw_circle(p,3.4,c)
	draw_line(p+R*21.,p+R*128.,ink(c,.42),.9,true)
	draw_line(p+D*21.,p+D*69.,ink(c,.32),.88,true)
	var o=origin+Vector2(36.,379.)
	var spec=["青龙引剑","白虎破山","朱雀焚天","灵鹤缚魂"][j]
	var small=["剑 修","体 修","魔 修","鬼 修"][j]
	for i in range(2):glow(o+R*46.,258.,96.,Color("08121b"),.72)
	draw_string(FONT,o+Vector2(3.,-3.),small,HORIZONTAL_ALIGNMENT_LEFT,-1,15,c)
	for i in range(4):
		draw_string(FONT,o+Vector2(33.*i,30.),spec[i],HORIZONTAL_ALIGNMENT_LEFT,-1,25,PALE_UI)
	draw_line(o+R*49.-D*9.,o+R*125.-D*9.,ink(c,.66),1.,true)
func dragon_plate(p,w,a):
	var v=int(t*12.)
	var horn=p+Vector2(-19.,-158.)
	var jaw=p+Vector2(247.,-32.)
	var q=p+Vector2(-131.,-131.)
	var e=p+Vector2(-264.,70.)
	var pulse0=.57+.38*cos(t*11.)
	filaments(e,p+Vector2(-321.,-84.),q,3.1,a*(.79+.17*pulse0),v+14.,31)
	filaments(q,p+Vector2(-85,-165),horn,3.1,a*.86,v+19.8,12)
	filaments(jaw,p+Vector2(367.,42.),p+Vector2(128.,132.),4.9,a*(.72+.26*pulse0),v+391.,31)
	filaments(e,p+Vector2(-16.,204.),p+Vector2(128.,132.),3.28,a*(.63+.25*pulse0),v+107.,40)
	for i in 4:
		var angle=t*.79+PI*i*.5
		var pt=p+oval(311.,angle,.49).rotated(-.198)
		if (pt.x>p.x and pt.y<p.y-9.) or (pt.x<200. and pt.y>317.):continue
		jian(pt,atan2(.49*cos(angle),-sin(angle))-.198,.60,a*.84,true)
		paint_arc(p,311.,.49,-.198,angle-1.12,1.012,2.18,JADE,THUNDER,.92*a)
	charge_spark(jaw,52.,a,JADE,THUNDER,-.16)
	charge_spark(horn,43.,a,JADE,AQUA,-.5)
	glow(p+Vector2(167.,-78.),53.,22.,GOLD,.61*a)
func tiger_plate(p,w,a):
	var paw=p+Vector2(261.,38.)
	var v=fposmod(t*1.34+.56,1.)
	if sheet:v=.482
	var hit=.44+.56*sin(PI*v)
	var u1=sin(PI*v)
	for j in 2:
		var s=86.+j*42.+v*62.
		var off=paw-R*(27.+j*14.)
		paint_arc(off,s,.631,1.36,3.29,2.67,14.-5.*j,AMBER,LIGHT,a*hit)
		paint_arc(off,s+7.,.631,1.36,3.36,2.37,3.2,WARM,HI,a*hit)
		paint_arc(off,s-3.,.617,1.36,3.46,2.34,2.26,GOLD,Color.WHITE,a*hit)
	charge_spark(paw+R*22.,57.+34.*hit,a*hit,AMBER,LIGHT,.13)
	for j in range(34):
		var q=fposmod(.53*t+frac(j+56.1),1.)
		var theta=-1.51+frac(23.27+j)*3.1
		var dist=(71.+65.*absf(sin(theta)))*q
		var pt=paw+pol(dist,theta)+D*(q*q*45.)
		var op=gate(.01,.22,.7,1.,q)*a
		if j%4==0:
			leafshard(pt,13.+10.*frac(j+4.),6.,theta+t*.74,Color("9f631c"),op,HI)
		else:
			draw_line(pt,pt-pol(10.+12.*frac(j+6.),theta),ink(WARM,op),1.31,true)
		if j%3==0:star(pt,16.,Color.WHITE,op,t)
	for j in 2:
		paint_arc(p,303.+17.*j,.544,-.23,2.78+j*.13+t*.092,1.57+j*.18,7.-j*3.,AMBER,HI,a*.87)
func fire_plate(p,w,a):
	var v=sin(t*3.)*19.
	for j in range(3):
		var tail=p+Vector2(-279.,103.-26.*j)
		var ctrl=p+Vector2(219.,227.-j*19.)
		var tip=p+Vector2(223.+j*19.,69.+j*8.)
		streamer(tail,tail+Vector2(291.,-116.+v),ctrl,tip,11.-j*3.,SCARLET,WARM,a*.83)
		firespray(tail,tail+Vector2(291.,-116.+v),ctrl,tip,j,a)
	for j in range(22):
		var phi=j*2.4+sin(t+j)*.146
		var f=fposmod(frac(j+34.9)+t*.63,1.)
		var dr=oval(214.+153.*frac(j+.832),phi,.466)
		var pt=p+dr+Vector2(39.*f,-78.*(f-.51))
		var on=gate(.0,.16,.59,1.,f)*a
		if pt.x<205. and pt.y>778.:continue
		if j%3==0:flaming_quill(pt,pol(1.,-1.53+cos(phi*2.44+t)),30.+j,on)
		else:charge_spark(pt,16.+frac(j+28.)*12.,on,SCARLET,WARM,phi)
	for j in range(9):
		var q=j/8.
		var pos=p+Vector2(-100.-75.*sin(q*PI),-157.+173.*q)
		var f=(.58+.36*sin(t*8.+j*1.77))*a
		glow(pos,63.,36.,FIRE,f*.88,.47)
		star(pos,17.,HI,f,.22)
	paint_arc(p,265.,.63,-.26,4.66+.016*v,1.3,12.,SCARLET,HI,a*.89)
func crane_plate(p,w,a):
	var v=t*.38
	var o=p+Vector2(-82.,-9.)
	paint_arc(o,177.,1.,-.07,1.54,2.54,21.,NITE,Color("acc8ff"),a*.92)
	paint_arc(o,175.,1.,-.07,1.71,2.31,8.,MOON,LIGHT,a*.78)
	ring(o,188.,1.,ink(Color("c3d5ff"),.44*a),.86,-.07,1.46,2.68)
	for j in range(5):
		var phi=TAU*j/5.+v
		var x=p+oval(314.,phi,.489)
		var y=p+oval(314.,phi-.65,.489)
		var f=a*(.68+.27*cos(j+t*2.97))
		streamer(y,y+Vector2(24.,22.),x-Vector2(36.,8.),x,4.2,MOON,AQUA,f)
		spirit_candle(x,11.6+3.43*sin(j+5.*t),f,j)
	var dot=o+pol(175.,2.53+sin(v)*.8)
	charge_spark(dot,38.,a,MOON,Color.WHITE,.67)


func filaments(p,b,q,w,a,v,n):
	var path=jagged(p,b,q,v,17.,n)
	var cross=(q-p).normalized().orthogonal()
	for j in range(1,n-1):
		var power=frac(v+4.842+j)
		var axis=(path[j+1]-path[j-1]).normalized()
		var mark=path[j]
		if j%4==1:
			var tip=mark+(cross*signf(.5-power)*41.+axis*57.)*(power*.49+.56)
			if tip.y<15.:tip.y=16.
			var sub=jagged(mark,mark.lerp(tip,.47)+axis*15.,tip,v+j*72.,8.1,10)
			flash_segment(sub,VOLT,THUNDER,w*.391,a*.86)
			var fork=sub[3]
			flash_segment(jagged(fork,fork+axis*19.,fork+axis*33.-cross*13.,v+j*63.,5.1,7),VOLT,AQUA,.92,a*.85)
		if j%9==3:
			glow(mark,58.,46.,Color("00bcdf"),a*.59)
			star(mark,23.,LIGHT,a)
		var pt=mark+cross*(power-.5)*28.
		draw_circle(pt,power*1.4,ink(AQUA,a*.92))
	flash_segment(path,VOLT,THUNDER,w,a)
func firespray(p,q,r,tip,j,a):
	for i in range(89):
		var h=fposmod(frac(i+j*17.+33.3)+.52*t,1.)
		var u=frac(i+1.36)
		var n=frac(i+11.33+j)
		var pt=p.bezier_interpolate(q,r,tip,h)
		var prev=p.bezier_interpolate(q,r,tip,h-.02)
		var dir=(pt-prev).normalized()
		pt+=dir.orthogonal()*((2.*u-1.)*21.*sin(h*PI))+D*(n-.8)*5.
		var d=2.+pow(n,3.)*13.
		var power=a*gate(.02,.32,.88,1.,h)
		draw_line(pt,pt-dir*d,ink(FIRE,power*.83),n*2.2+.27,true)
		if i%4==0:
			draw_circle(pt,.61+u,ink(HI,power))
			glow(pt,24.,9.,SCARLET,power*.84,dir.angle())

