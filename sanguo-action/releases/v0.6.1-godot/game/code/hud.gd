extends "res://code/brush.gd"
const INK=Color("08131ffe")
const FLARE_HUD=Color("ffc656")
const MUTED=Color("c4cec9")
const EDGE=Color("c8a265")
const TRAIT=["飞剑折返穿敌，留一剑挡妖火","迎击格挡，第三拳挑飞近敌","连爪汲取气血，唤魔相突进","幽火追敌，尸将夹击定身"]
var g
var hot:Dictionary={}
var safe:=46.
var mid:=640.
var top:=0.
var ground:=720.
var stick:=Vector2(158,562)
var ult:=Vector2(1140,553)
var dodge:=Vector2(987,607)
var menu:=true
var terminal:=false

func _ready():
	top_level=true
	g=get_parent()

func layout():
	sz=get_viewport_rect().size/render_factor
	safe=clampf((sz.x-1280.)*.18+36.,36.,112.)
	mid=sz.x*.5
	top=maxf(0.,(sz.y-801.)*.5)
	ground=sz.y-top
	stick=Vector2(safe+128.,ground-147)
	ult=Vector2(sz.x-safe-102.,ground-151)
	dodge=Vector2(ult.x-165,ground-104)

func _draw():
	hot.clear()
	layout()
	w=g.w
	terminal=(w!=null and w.outcome!=0 and g.victory_lock<=0)
	low=g.low
	clock=g.clock
	tint=TINT[g.hero]
	if w==null:
		lobby()
		return
	if g.cinema: return
	if g.harm>0:
		draw_rect(Rect2(O,sz),a(Color("ff271a"),g.harm*.16))
	if g.white>0:
		draw_rect(Rect2(O,sz),a(IVORY,g.white*.2))
	hud()
	if w.outcome!=0 and g.victory_lock<=0: result()
	elif w.draft: scrolls()
	elif g.paused: journal()

func find_action(p:Vector2)->String:
	for k in hot:
		if hot[k].has_point(p): return k
	return ""

func shade(rect:Rect2,c:Color,up:=false):
	var p:=rect.position
	var q:=rect.end
	var ax:=c if up else a(c,0)
	var ay:=a(c,0) if up else c
	draw_polygon(PackedVector2Array([p,Vector2(q.x,p.y),q,Vector2(p.x,q.y)]),PackedColorArray([ax,ax,ay,ay]))

func box(rect:Rect2,c:Color,line:Color,ed:=1.5,cut:=9.):
	var p:=rect.position
	var q:=rect.end
	var u:=cut
	var border:=PackedVector2Array([p+Vector2(u,0),Vector2(q.x-u,p.y),Vector2(q.x,p.y+u),q-Vector2(0,u),q-Vector2(u,0),Vector2(p.x+u,q.y),Vector2(p.x,q.y-u),p+Vector2(0,u),p+Vector2(u,0)])
	draw_colored_polygon(border.slice(0,8),c)
	draw_polyline(border,line,ed,true)

func button(id:String,name1:String,x:float,y:float,width:float,h:=62.,lit:=false,n:=25):
	var r:=Rect2(x-width*.5,y-h*.5,width,h)
	hot[id]=r.grow(3)
	box(r,Color("eab968") if lit else Color("081929ec"),Color("ffe5af") if lit else a(EDGE,.81),1.7)
	if lit:
		shade(r.grow(-5.),Color("ffe4a980"),true)
		box(r.grow(-5),Color.TRANSPARENT,Color("865435bf"),1.,6.)
	line_text(name1,Vector2(x,y),n,Color("321d15") if lit else IVORY,0,0 if lit else 3)

func lobby():
	draw_texture_rect(art.sun,Rect2(O,sz),false)
	draw_rect(Rect2(O,sz),Color("05111ad0"))
	shade(Rect2(0,0,sz.x,225+top),Color("071727d0"),true)
	var y0:=top+57
	icon("logo",Vector2(safe+101,y0+3),Vector2(218,89))
	line_text("虎牢关",Vector2(safe+243,y0-5),37,GOLD,1)
	line_text("四道试炼",Vector2(safe+399,y0-3),26,IVORY,1)
	draw_line(Vector2(safe+376,y0-15),Vector2(safe+376,y0+13),Color("bc995baf"),1.5)
	var right:=sz.x-safe
	if OS.has_feature("web") and JavaScriptBridge.eval("!!(document.fullscreenEnabled || document.webkitFullscreenEnabled)",true):
		button("full","全屏" if !g.is_fullscreen() else "退出全屏",right-370,y0,132,50,false,21)
	button("sound","声音开" if g.sound else "声音关",right-59,y0,118,50,false,21)
	button("quality",g.quality_text(),right-209,y0,147,50,false,21)
	var y:=top+112
	var h:=ground-y-151.
	var width:=(sz.x-2*safe-39.)*.25
	for j in 4:
		var x:=safe+(width+13)*j
		var pick:bool=g.hero==j
		var col:Color=TINT[j]
		var b:=Rect2(x,y,width,h)
		var center:=b.get_center()
		hot["hero"+str(j)]=b
		draw_rect(b,Color("0a1e2c"))
		shade(b,a(col,.38 if pick else .21),true)
		var head:Texture2D=art["hero"+str(j)]
		var source:=Vector2(head.get_width(),head.get_height())
		var tw:=minf(source.x,source.y*width/h)
		var th:=minf(source.y,source.x*h/width)
		var crop:=clampf(source.x*[.565,.59,.54,.56][j]-tw*.5,0,source.x-tw)
		draw_texture_rect_region(head,b,Rect2(crop,0,tw,th),Color.WHITE if pick else Color(.82,.85,.92))
		shade(Rect2(x,b.end.y-h*.49,width,h*.49),Color("03101aff"))
		shade(Rect2(x,b.end.y-140,width,140),Color("040e19f5"))
		var top_tag:=Vector2(x+32.,y+16)
		box(Rect2(top_tag.x-19,top_tag.y,39,82),Color("8b281b") if pick else Color("091825ed"),GOLD if pick else a(col,.77),1.4,4)
		for n in 2: line_text(War.WAYS[j][n],top_tag+Vector2(1,24+n*32),25,IVORY if pick else col)
		line_text(War.NAMES[j],Vector2(center.x,b.end.y-76.),40,IVORY)
		line_text(War.ARTS[j],Vector2(center.x,b.end.y-32.),24,col)
		draw_rect(b,GOLD if pick else a(EDGE,.59),false,3.2 if pick else 1.4)
		if pick:
			draw_rect(b.grow(-6),a(GOLD,.67),false,1.)
			draw_colored_polygon(PackedVector2Array([Vector2(center.x-13.,b.end.y),Vector2(center.x+13.,b.end.y),Vector2(center.x,b.end.y+11.)]),GOLD)
	var foot:=ground-74
	var hidx:int=g.hero
	icon("arm"+str(hidx),Vector2(safe+39,foot),Vector2(77,77))
	line_text(War.WAYS[hidx]+"  ·  "+War.SKILLS[hidx][0]+"  "+War.SKILLS[hidx][1]+"  "+War.SKILLS[hidx][2],Vector2(safe+94,foot-16),23,tint,1)
	line_text(TRAIT[hidx],Vector2(safe+94,foot+18),21,IVORY,1)
	button("horde","300 兵潮",right-501,foot,163,69,false,24)
	button("duel","挑战吕布",right-314,foot,170,69,false,24)
	button("start","踏 入 虎 牢",right-104,foot,211,76,true,29)

func meter(p:Vector2,width:float,h:float,amt:float,c:Color):
	var r:=Rect2(p,Vector2(width,h))
	draw_rect(r,Color("081220ef"))
	draw_rect(r.grow(-2.),Color("1a232b"))
	var l:=maxf(0.,(width-4.)*clampf(amt,0.,1.))
	if l>0:
		draw_rect(Rect2(p+Vector2(2,2),Vector2(l,h-4)),c)
		draw_rect(Rect2(p+Vector2(2,2),Vector2(l,3)),Color("fffad852"))
	draw_rect(r,Color("dabc8398"),false,1.2)

func hud():
	var x:=safe
	var y:=top+22.
	var end:=sz.x-safe
	shade(Rect2(0,0,sz.x,y+113),Color("041020c4"),true)
	box(Rect2(x+25,y,310,82),Color("07121ed7"),Color("ba976acc"))
	icon("face"+str(g.hero),Vector2(x+41,y+40),Vector2(83,83))
	line_text(War.NAMES[g.hero]+"    "+War.REALMS[w.stage]+"  ·  "+str(w.level)+" 阶",Vector2(x+91,y+15),19,IVORY,1)
	meter(Vector2(x+90,y+31),231,19,w.hp/w.mh,Color("c33828"))
	meter(Vector2(x+90,y+55),231,18,w.mp/100.,Color("047ecc"))
	line_text("%d / %d"%[ceili(w.hp),ceili(w.mh)],Vector2(x+203,y+40),16)
	line_text("%d / 100"%int(w.mp),Vector2(x+203,y+64),16)
	var center:=mid+30
	if w.boss:
		line_text(War.BOSSES[w.stage]+"   ·   "+["初式","变招","入魔"][w.phase-1],Vector2(center,y+14),24,GOLD)
		meter(Vector2(center-189,y+37),378,17,w.bh/w.bmax,Color("bd3037"))
		for r in [.35,.7]: draw_line(Vector2(center-189+378*r,y+36),Vector2(center-189+378*r,y+55),GOLD,2)
	elif w.mode==2:
		line_text("兵潮演武   ·   气血不减",Vector2(center,y+14),25,GOLD)
		line_text("已斩 %d     在场 %d"%( [w.kills,w.count] ),Vector2(center,y+45),20,IVORY)
	else:
		line_text("第 %d 阵    斩敌 %d / %d"%[w.stage+1,w.wave_k,War.GOALS[w.stage]],Vector2(center,y+16),24,IVORY)
		meter(Vector2(center-148,y+39),296,10,float(w.wave_k)/War.GOALS[w.stage],GOLD)
	line_text("%02d:%02d    %d 分"%[int(w.t/60),int(w.t)%60,w.score],Vector2(center,y+75),20,IVORY)
	button("pause","行囊  ·  暂停",end-81,y+29,166,53,false,22)
	var rate:="测帧中" if g.perf_frames==0 and w.t<.55 or g.sum_frame==0. else "%d 帧"%g.points_fps
	line_text(rate+"   /   同屏 %d"%w.active_count,Vector2(end,y+78),20,IVORY,-1)
	if w.boss:
		meter(Vector2(center-189,y+56),378,5,w.facets,FLARE_HUD)
	if w.route==0 or w.route==1:
		var cd:=w.flight_cd if w.route==0 else w.counter_cd
		var name2:="护剑" if w.route==0 else "格挡"
		var text2:=name2+"就绪" if cd<=0. else name2+" %.1f"%cd
		if w.route==0 and w.cast>=0 and w.cast<1.15: text2="结阵中"
		line_text(text2,Vector2(x+90,y+105),19,tint,1)

	if w.streak>1:
		var label:="连击  ×%d"%(1+int(w.streak>=10)+int(w.streak>=30)+int(w.streak>=60)+int(w.streak>=100))
		line_text(str(w.streak),Vector2(end-5,y+145),48,GOLD,-1)
		line_text(label,Vector2(end,y+192),22,IVORY,-1)
		meter(Vector2(end-105,y+212),103,6,w.chain/2.7,tint)
	if w.note>0 and w.cast<0:
		line_text(w.message,Vector2(mid,top+139),24,a(GOLD,minf(1.,w.note*4)))
	if w.cast>=.08 and w.cast<1.21:
		var opacity:=minf(smoothstep(.08,.29,w.cast),1.-smoothstep(.88,1.2,w.cast))
		var pt:=Vector2(end-198,top+178)
		box(Rect2(pt-Vector2(26,30),Vector2(52,220)),Color(.018,.03,.08,.65*opacity),a(tint,.71*opacity))
		for j in 4: line_text(War.ARTS[g.hero][j],pt+Vector2(0,53*j),41,a(IVORY,opacity))
	controls()

func controls():
	var at:Vector2=g.anchor if g.finger>=0 else stick
	var v:Vector2=g.axis*61
	draw_circle(at,90,Color("06172265"))
	ring(at,90,1.,Color("ffebbf92"),2.7)
	ring(at,77,1.,Color("f7e2bf62"),1.5)
	for i in 4:
		var d:=Vector2.from_angle(i*PI*.5)
		beam(at+d*65,at+d*77,Color("ffe5b3ab"),2.6)
	draw_circle(at+v,35,Color("112333a0"))
	ring(at+v,35,1,Color("f6dfabeb"),3.7)
	var ready:=w.cd<=0 and w.mp>=w.cost
	for j in 2:
		var p:=dodge if j else ult
		var r:=59 if j else 76
		var k:float=(0. if w.fly else w.evade) if j else w.cd
		var col:Color=IVORY if j else tint
		var ok:bool=w.evade<=0 if j else ready
		if ok: halo(p,r*1.55,a(col,.38))
		draw_circle(p,r,Color("041721c9"))
		if !j:
			icon("arm"+str(w.route),p+UP*9,Vector2(97,97),a(Color.WHITE,.91 if ready else .29))
		ring(p,r,1.,a(EDGE,.82),3.8)
		ring(p,r-5,1,a(col,.85 if ok else .3),1.9)
		if k>0:
			draw_circle(p,r-7,Color("05111bbe"))
			var m:float=w.dodge_cd if j else (4.8 if w.mode==2 else 8.2)
			ring(p,r,1.,col,5.,-PI*.5,TAU*clampf(1.-k/m,0.,1.))
			line_text("%.1f"%k,p,31)
		elif j: line_text("遁光" if w.fly and w.stage>1 else "御剑" if w.fly else "闪",p,30,IVORY)
		elif !ready: line_text("缺蓝",p,26,BLUE)
		line_text(("长按飞行" if w.stage else "闪避") if j else "绝技  %d 灵"%ceili(w.cost),p+Vector2(0,r+18),19,col)


func overlay():
	draw_rect(Rect2(O,sz),Color("010812d9"))

func scrolls():
	overlay()
	var y:=sz.y*.5
	line_text("悟 道  ·  择 一 修 习",Vector2(mid,y-272),45,GOLD)
	line_text("战斗已暂停    选择后立即生效，行囊中可查看",Vector2(mid,y-210),22,MUTED)
	for j in 3:
		var card:Array=w.cards[j]
		var id:int=card[0]
		var grade:int=card[1]
		var col:Color=QUAL[grade]
		var x:=mid+(j-1)*364
		var rc:=Rect2(x-169,y-158,338,386)
		hot["card"+str(j)]=rc
		box(rc,Color("0d2031ef"),col,2.,13.)
		box(rc.grow(-7),Color.TRANSPARENT,a(col,.48),1.,9.)
		halo(Vector2(x,y-66),130,a(col,.39))
		icon("it"+str(id),Vector2(x,y-65),Vector2(124,124))
		line_text(War.GRADES[grade]+"   /   "+("功法" if id<6 else "古宝" if id<12 else "法宝"),Vector2(x,y+16),20,col)
		line_text(War.BLESS[id],Vector2(x,y+63),34,IVORY)
		line_text(w.DESC[id],Vector2(x,y+113),19,MUTED)
		line_text(w.detail(id,grade),Vector2(x,y+165),25,col)
	line_text("每次悟道回复 10 气血",Vector2(mid,y+269),20,IVORY)

func journal():
	overlay()
	var c:=sz*.5
	var l:=mid-534
	var t:=c.y-300
	box(Rect2(l-35,t-17,1138,634),Color("061421ef"),EDGE,2.)
	line_text(War.NAMES[g.hero]+"  ·  "+War.WAYS[g.hero],Vector2(l+22,t+48),36,GOLD,1)
	line_text("行 囊",Vector2(l+505,t+48),33,GOLD,1)
	line_text("已获 %d 件"%w.bag.size() if w.mode==0 else War.ARTS[g.hero],Vector2(mid+481,t+45),21,IVORY,-1)
	draw_line(Vector2(l+458,t+31),Vector2(l+458,t+423),a(EDGE,.56),1.5)
	var entries=["气血 %d / %d     灵力 %d / 100"%[ceili(w.hp),ceili(w.mh),int(w.mp)],"攻击 %d%%            减伤 %d%%"%[roundi(w.power*100),roundi(w.ward*100)],"回蓝 %.1f / 秒       绝技 %d 灵"%[w.recovery,ceili(w.cost)],"闪避 %.2f 秒         已斩 %d"%[w.dodge_cd,w.kills]]
	for j in 4: line_text(entries[j],Vector2(l+24,t+113+44*j),22,IVORY,1)
	line_text("左侧移动，近敌自动出招",Vector2(l+23,t+317),21,tint,1)
	line_text("迎击瞬间闪避可破招、回蓝",Vector2(l+23,t+357),21,tint,1)
	line_text("筑基后长按闪避，可耗蓝飞行",Vector2(l+23,t+397),21,tint,1)
	if w.bag.is_empty():
		if w.mode==2:
			line_text("兵潮试招",Vector2(l+789,t+121),31,GOLD)
			line_text("在场 300 人，击倒后自动补兵",Vector2(l+789,t+183),22,IVORY)
			line_text("峰值同屏 %d 人   ·   已斩 %d 人"%[g.peak_count,w.kills],Vector2(l+789,t+231),22,IVORY)
			if g.sum_frame>0. and g.fps_min<1000:
				line_text("平均 %.1f 帧    最低 %d 帧"%[g.horde_frames/g.sum_frame,g.fps_min],Vector2(l+789,t+290),28,tint)
				line_text("最低帧率按约 0.7 秒统计，不含暂停",Vector2(l+789,t+336),19,MUTED)
			else: line_text("正在统计帧率",Vector2(l+789,t+293),22,tint)
		elif w.mode==1:
			line_text("吕布   ·   三阶段",Vector2(l+789,t+121),31,GOLD)
			line_text("横扫避开正面，突刺向两侧闪避",Vector2(l+789,t+192),22,IVORY)
			line_text("红圈合拢前闪避，破招后伤害提高",Vector2(l+789,t+243),22,IVORY)
			line_text("金条蓄满后，重击可使首领露出破绽",Vector2(l+789,t+294),22,tint)
		else:
			line_text(War.ARTS[g.hero],Vector2(l+789,t+145),33,GOLD)
			line_text(TRAIT[g.hero],Vector2(l+789,t+202),24,tint)
			line_text("斩敌悟道后，功法与宝物会收入行囊",Vector2(l+789,t+285),22,MUTED)
	for i in w.bag.size():
		var id:int=w.bag[i][0]
		var g1:int=w.bag[i][1]
		var p:=Vector2(l+503+i%3*200,t+139+(i/3)*108)
		icon("it"+str(id),p,Vector2(57,57))
		line_text(w.BLESS[id],p+Vector2(37,-13),22,QUAL[g1],1)
		line_text(w.detail(id,g1),p+Vector2(37,16),17,IVORY,1)
	var b:=t+480
	button("quality",g.quality_text(),mid-414,b,240,58,false,23)
	button("calm","震动关" if g.calm else "震动开",mid-135,b,238,58,false,23)
	button("sound","声音开" if g.sound else "声音关",mid+138,b,238,58,false,23)
	button("retry","重新挑战",mid+410,b,236,58,false,23)
	button("home","返回选将",mid-269,t+562,509,65)
	button("resume","继续战斗",mid+268,t+562,511,65,true)

func result():
	overlay()
	var y:=sz.y*.5
	var win:=w.outcome>0
	var col:=GOLD if win else Color("ff9166")
	halo(sz*.5,495,a(tint,.16))
	icon("seal",sz*.5,Vector2.ONE*614,Color(1,1,1,.105),clock*.13)
	line_text(("击 破 吕 布" if w.mode==1 else "虎 牢 破 阵") if win else "兵 败 虎 牢",Vector2(mid,y-213),65,col)
	line_text(War.NAMES[g.hero]+"   ·   "+War.WAYS[g.hero]+"   ·   "+War.REALMS[w.stage],Vector2(mid,y-118),28,IVORY)
	for i in 4:
		var x:=mid+(i-1.5)*211
		line_text(["战斗得分","斩敌","最高连击","历时"][i],Vector2(x,y-26),23,MUTED)
		line_text([str(w.score),str(w.kills),str(w.best),"%02d:%02d"%[int(w.t/60),int(w.t)%60]][i],Vector2(x,y+27),39,IVORY)
	line_text(("三式尽破，演武得胜" if w.mode==1 else "力破虎牢，诸将俯首") if win else "败于 "+w.last_blow+"    ·    看准红色预警末端闪避",Vector2(mid,y+116),24,col)
	button("home","返回选将",mid-181,y+222,322,75)
	button("retry","再战一场",mid+181,y+222,322,75,true)
