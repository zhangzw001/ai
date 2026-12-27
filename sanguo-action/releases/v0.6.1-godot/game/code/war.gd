extends RefCounted

# One fixed-clock simulation drives Android, Web and the balance runner.
const NAMES = ["赵云","关羽","孙尚香","诸葛亮"]
const WAYS = ["剑修","体修","魔修","鬼修"]
const ARTS = ["青篁分光","玄鳞霸体","赤魇真身","幽冥引煞"]
const BOSSES = ["李傕","华雄","吕布"]
const REALMS = ["炼气","筑基","元婴"]
const GOALS = [280,430,620]
const SKILLS = [["御剑","回锋","分光","青篁分光"],["进步","冲拳","挑山","玄鳞霸体"],["探爪","追魂","夺魄","赤魇真身"],["引魂","役尸","拘灵","幽冥引煞"]]
const BLESS = ["紫霄诀","玄武经","青莲心法","飞燕诀","转灵诀","无相步","金刚印","回春玉","星辰砂","雷纹古镜","玄冰铃","还魂灯","天罡剑匣","赤金虫巢"]
const DESC = ["提升所有招式伤害","提高气血上限并回复","提高每秒回蓝","提高普通攻击速度","减少绝技耗蓝","缩短闪避冷却","降低受到的伤害","每秒自动恢复气血","提升移动速度","提升绝技伤害","扩大普攻范围","击败首领时回复更多气血","每三击发出辟邪剑阵","每三击放出追魂金虫"]
const BONUS = ["威力 +%d%%","气血 +%d","回蓝 +%.1f / 秒","攻速 +%d%%","消耗 −%d","闪避 −%d%%","减伤 +%d%%","回血 +%.1f / 秒","移速 +%d%%","威力 +%d%%","范围 +%d%%","回复 +%d%%","额外伤害 55%%","追击伤害 60%%"]
const GRADES = ["凡品","良品","珍品","灵品","仙品"]
const CAP = 360
const MIN_POS = Vector2(104,165)
const MAX_POS = Vector2(1800,1120)
const MID = Vector2(952,642)
const DT = 1.0/30.0
var rng = RandomNumberGenerator.new()
var route:int
var mode:int
var hp:float
var mh:float
var mp:=100.0
var power:=1.0
var tempo:=1.0
var ward:=0.0
var move_speed:=292.0
var cost:=46.0
var recovery:=5.2
var regen:=0.11
var dodge_cd:=1.92
var arc_size:=1.0
var ult_power:=1.0
var elixir:=0.36
var catch:int=0
var pos:=MID
var face:=Vector2.RIGHT
var aim:=Vector2.RIGHT
var motion:=Vector2.ZERO
var dash_dir:=Vector2.RIGHT
var dash:=0.0
var evade:=0.0
var guard:=0.0
var fly:=false
var fly_empty:=false
var perfect:=false
var flinch:=0.0
var hurt_dir:=Vector2.ZERO
var atk:=0.0
var swing:=0.0
var striker:=0
var delayed:=false
var cast:=-1.0
var focus:=MID
var cd:=0.0
var score:=0
var streak:=0
var best:=0
var chain:=0.0
var kills:=0
var wave_k:=0
var stage:=0
var t:=0.0
var frame:=0
var spawn:=0.0
var count:=0
var peak:=0
var defeated:=0
var draft:=false
var waiting:=false
var cards:Array=[]
var bag:Array=[]
var level:=1
var outcome:=0
var message:=""
var note:=0.0
var slow:=false
var spark_count:=0
var events:Array=[]
var silent:=false
var boss:=false
var bp:=Vector2.ZERO
var bh:=0.0
var bmax:=1.0
var phase:=1
var bmode:=0
var kind:=0
var sequence:=0
var timer:=0.0
var wind:=0.0
var bdir:=Vector2.LEFT
var origin:=Vector2.ZERO
var dest:=Vector2.ZERO
var brange:=0.0
var bflash:=0.0
var open:=0.0
var marks:Array[Vector2]=[]
var shots:Array=[]
var archer_cd:=0.0
var active_count:=0
var mobpos:=PackedVector2Array()
var impart:=PackedVector2Array()
var sep:=PackedVector2Array()
var life:=PackedFloat32Array()
var pace:=PackedFloat32Array()
var flash:=PackedFloat32Array()
var tele:=PackedFloat32Array()
var sights:=PackedVector2Array()
var race:=PackedInt32Array()
var grid:=PackedInt32Array()
var nxt:=PackedInt32Array()
var cursor:=0
var killgate:=0
var track:=0
var forced:=false
# Combat states use the same fixed time step, independent of rendering quality.
var prev_pos:=MID
var prev_bp:=MID
var oldmob:=PackedVector2Array()
var airborne:=PackedFloat32Array()
var snare:=PackedFloat32Array()
var swing_step:=0
var swing_width:=0.30
var flight_cd:=0.
var mail:=0.
var fall_power:=0.
var blades:Array=[]
var ghosts:Array=[]
var target_point:=MID
var hand_dir:=Vector2.RIGHT
var cast_dir:=Vector2.RIGHT
var wounds:=0
var deflects:=0
var total_hit:=0.
var boss_hits:=0.
var shatters:=0
var facets:=0.
var counter_cd:=0.
var lunge:=0.
var strikes_landed:=0
const STRIDE=[.43,.426,.375,.42]
const STRENGTH=[1.025,1.,1.,1.045]
const RANGE=[395.,162.,213.,339.]
const RANK_HP=[249.,175.,171.,259.]
const GUARD=[0.052,0.028,0.0,0.04]
const HIT_TIME=[.115,.127,.097,.12]
const GHOST_LIGHT=Color("49f6c6")

var damage_sources:=[0,0,0]
var last_blow:=""
var last_hit:=Vector2.ZERO

func _init(hero:int=0,trial:int=0,seed_id:int=0):
	route=hero
	mode=trial
	if seed_id: rng.seed=seed_id
	else: rng.randomize()
	mh=RANK_HP[route]
	hp=mh
	ward=GUARD[route]
	move_speed=[293.,285.,305.,286.][route]
	power=STRENGTH[route]
	if route==3: recovery=5.85
	for arr in [mobpos,impart,sep,life,pace,flash,tele,sights,race,nxt,airborne,oldmob,snare]:
		arr.resize(CAP)
	grid.resize(64*44)
	if mode==1:
		stage=2
		power*=1.47
		boss_start()
		for j in 28: reinforce(245.0,440.)
		say("演武 · 完美闪避可打断追击",2.0)
	elif mode==2:
		for j in 300: reinforce(138.,492.)
		say("移动聚怪，点亮绝技后释放",1.58)
	elif mode==3:
		for j in 42: reinforce(150.,425.)
	else:
		for j in 108: reinforce(214.,534.)
		say("左侧走位   ·   近敌自动出招",2.55)

func say(a:String,d:float=1.5):
	message=a
	note=d

func event(tag:String,p:Vector2,v:Vector2=Vector2.ZERO,x:float=0.0,y:float=0.0):
	if !silent: events.append([tag,p,v,x,y])

func fit(p:Vector2)->Vector2:
	return p.clamp(MIN_POS,MAX_POS)

func reinforce(inner:float,outer:float):
	if count>=CAP: return
	var i:=cursor
	while life[i]>0: i=(i+1)%CAP
	cursor=(i+1)%CAP
	var v:=Vector2.from_angle(rng.randf()*TAU)
	var p:=pos+v*rng.randf_range(inner,outer)*Vector2(1,.77)
	if fit(p).distance_squared_to(pos)<inner*inner*.53: p=pos-v*inner
	mobpos[i]=fit(p)
	oldmob[i]=mobpos[i]
	airborne[i]=0.
	snare[i]=0.
	var roll:=rng.randf()
	var typ:=0 if roll<.61 else 1 if roll<.76 else 2 if roll<.94 else 3
	race[i]=typ
	life[i]=[34.,57.,31.,74.][typ]*(1.+stage*.18)
	pace[i]=[118.,93.,107.,149.][typ]*rng.randf_range(.92,1.17)*(1.+stage*.082)
	flash[i]=0
	tele[i]=-rng.randf_range(.4,1.8)
	impart[i]=Vector2.ZERO
	sep[i]=Vector2.ZERO
	count+=1
	peak=maxi(peak,count)

func respawn(dt:float):
	if mode==3: return
	if mode==2:
		while count<300: reinforce(274.,497.)
		return
	if !boss and wave_k>=GOALS[stage]:
		for i in CAP:
			if life[i]>0 and count>18:
				life[i]=0
				count-=1
		boss_start()
	if boss:
		if count<6+phase*3 and int(t*30)%35==0: reinforce(410.,525.)
		return
	spawn-=dt
	if spawn<=0:
		spawn+=1.9
		for j in mini(32+stage*8,176+stage*58-count): reinforce(390.,580.)

func hit_chain(by:int):
	streak+=1
	best=maxi(streak,best)
	chain=2.7
	score+=by*(1+int(streak>=10)+int(streak>=30)+int(streak>=60)+int(streak>=100))

func injure(amount:float,source:Vector2,cat:int):
	if dash>0:
		if !perfect:
			perfect=true
			mp=minf(100,mp+15)
			evade=minf(evade,.68)
			score+=150
			event("parry",pos,source)
			say("闪身破招   ·   回灵 15",.81)
			if boss and cat==2:
				open=1.28
				bmode=3
				timer=1.12
		return
	if guard>0. or (fly and cat==0) or outcome!=0: return
	var block:=route==1 and counter_cd<=0. and (mail>.2 or (delayed and face.dot(pos.direction_to(source))>-.08))
	if block:
		counter_cd=8.6
		guard=.29
		mail=.44
		mp=minf(100.,mp+5)
		deflects+=1
		event("block",pos+Vector2.UP*54,pos.direction_to(source),28.,2.)
		if cat==0: return
		amount*=.86
	if mode>=2: return
	wounds+=1
	var hurt:=amount*(1.-ward)*(0.49 if cast>=0. else 1.)
	hp=maxf(0.,hp-hurt)
	damage_sources[cat]+=roundi(hurt)
	last_blow=["兵潮合围","远程妖火",BOSSES[stage]][cat]
	hurt_dir=source.direction_to(pos)
	flinch=.16
	guard=.50 if cat!=2 else .58
	streak=0
	event("wound",pos,hurt_dir,hurt)
	if hp<=0: outcome=-1

func damage(i:int,amount:float,knock:Vector2,style:int=0):
	if i<0:
		if !boss or bh<=0: return
		var v:=amount*power*(1.36 if open>0 else 1.0)
		total_hit+=minf(v,bh)
		boss_hits+=v
		if style>1:
			fall_power=1. if style>=3 else .42
			facets+=.22 if style>=3 else .072
			if facets>=1. and bmode!=1 and bmode!=2:
				facets=0.
				open=.78
				timer=.68
				bmode=3
				shatters+=1
				event("shatter",bp,knock.normalized())
		bh=maxf(0,bh-v)
		bp=fit(bp+knock*.013)
		bflash=.116
		hit_chain(9)
		event("crit",bp+Vector2(0,-68),knock,v,style)
		return
	if life[i]<=0: return
	total_hit+=minf(amount*power,life[i])
	life[i]-=amount*power
	flash[i]=.102
	hit_chain(2)
	var struck:=mobpos[i]
	if life[i]<=0:
		life[i]=0
		count-=1
		kills+=1
		if !boss: wave_k+=1
		score+=11
		if kills%11==0: mp=minf(100.,mp+1.25)
		if !silent and spark_count<(7 if slow else 20):
			event("fall",struck,knock,race[i],style)
	else:
		impart[i]=knock
		if route==1 and style==2: airborne[i]=.36
		if route==3 and style>=2: snare[i]=.51
		if tele[i]>0 and race[i]!=3: tele[i]=-.63
	if !silent and spark_count<(7 if slow else 20):
		if spark_count<(5 if slow else 13): event("hit",struck+Vector2(0,-27),knock,amount,style)
		spark_count+=1

func nearby(r:float,from:Vector2)->int:
	var idx:=-2
	var near:=r*r
	for i in CAP:
		if life[i]<=0: continue
		var d:=mobpos[i].distance_squared_to(from)
		if d<near:
			near=d
			idx=i
	if boss and bp.distance_squared_to(from)<r*r: return -1
	return idx

func loc(i:int)->Vector2:
	return bp if i<0 else mobpos[i]

# Sword and servant attacks have travel time. Damage is resolved on contact,
# even if the caster has since moved. One pass per target per leg.
class FlyingBlade:
	var origin:Vector2
	var far:Vector2
	var pos:Vector2
	var prev:Vector2
	var lateral:Vector2
	var age:=0.
	var flight:=.26
	var strong:=false
	var pass_no:=0
	var index:int
	var serial:int
	var stamp:=PackedByteArray()
	var stack:=1.
	var tip:=Vector2.RIGHT
	var path:=PackedVector2Array()
	func _init(a:Vector2,goal:Vector2,side:Vector2,order:int,n:int,ch:int,mult:float):
		origin=a
		far=goal
		prev=a
		pos=a
		lateral=side
		tip=a.direction_to(goal)
		strong=ch==2
		serial=n
		index=order
		age=-.033*order
		flight=clampf(a.distance_to(goal)*.00065,.15,.293)
		stack=mult
		stamp.resize(CAP+1)
		path.append(a)
	func step(dt:float,owner_pos:Vector2):
		prev=pos
		age+=dt
		if age<0: return
		var k:=clampf(age/flight,0.,2.)
		pass_no=1 if k<=1. else 2
		var s:=k if pass_no==1 else k-1.
		var p:Vector2=origin.lerp(far,s) if pass_no==1 else far.lerp(owner_pos,s)
		pos=p+lateral*sin(k*PI)
		if prev!=pos: tip=prev.direction_to(pos)
		if path.size()>=5: path.remove_at(0)
		path.append(pos)

var last_sword_frame:=-5
func flying(dt:float):
	for j in range(blades.size()-1,-1,-1):
		var blade:FlyingBlade=blades[j]
		blade.step(dt,pos)
		if blade.age<0: continue
		var hits:=0
		var head:=blade.pos
		var dir:=blade.tip
		var hard:=blade.strong
		var first_pt:=head
		var size:float=(45. if hard else 38.)*arc_size
		# Pre-cull by the swept segment's bounds before point-to-line distance.
		var bounds:=Rect2(blade.prev,head-blade.prev).abs().grow(size)
		for i in range(-1 if boss else 0,CAP):
			if i>=0 and (life[i]<=0 or !bounds.has_point(mobpos[i])): continue
			if blade.stamp[i+1]==blade.pass_no: continue
			var local:=loc(i)
			var reach:float=size+(57. if i<0 else 0.)
			if Geometry2D.get_closest_point_to_segment(local,blade.prev,head).distance_squared_to(local)>reach*reach: continue
			blade.stamp[i+1]=blade.pass_no
			if !hits: first_pt=local
			var force:=dir*(137. if hard else 89.)
			var amount:=blade.stack*(1. if blade.pass_no==1 else .61)
			if i>=0: amount*=1.58
			damage(i,amount,force,2 if hard and blade.pass_no==2 and blade.index==0 else 1)
			hits+=1
		if hits>0 and frame-last_sword_frame>=3:
			last_sword_frame=frame
			strikes_landed+=1
			event("contact",first_pt+Vector2.UP*35.,dir,hits,2 if hard and blade.pass_no==2 else 1)
		if blade.age>=blade.flight*2.: blades.remove_at(j)

func summons(dt:float):
	for j in range(ghosts.size()-1,-1,-1):
		var g:Array=ghosts[j]
		g[0]-=dt
		if g[0]>0: continue
		var p:Vector2=g[1]
		var third:bool=g[2]
		var r:float=g[3]
		var n:=0
		for i in range(-1 if boss else 0,CAP):
			if i>=0 and life[i]<=0: continue
			var dv:=loc(i)-p
			if dv.length_squared()>pow(r+(61 if i<0 else 0),2): continue
			damage(i,g[4],dv.normalized()*(-88. if third else 117.),2 if third else 1)
			if third and i>=0: snare[i]=.74
			n+=1
			if n>=(20 if third else 12): break
		event("soulstrike",p,hand_dir,0,2 if third else 1)
		if n>0:
			event("contact",p+Vector2.UP*36.,hand_dir,n,2 if third else 1)
			strikes_landed+=1
		ghosts.remove_at(j)

func release():
	delayed=false
	var third:=swing_step==2
	var radius:float=RANGE[route]*arc_size
	var dmg:float=[49.,47.,42.,48.][route]*(1.36 if third else 1.)
	var targets:=0
	var m:=pos+Vector2(0,-46)
	var v:=aim
	var first:=nearby(radius+36.,pos)
	var distance:=radius*.68
	if first!=-2:
		var delta:=loc(first)-pos
		distance=delta.length()
		v=delta.normalized()
	if v==Vector2.ZERO: v=face if face!=Vector2.ZERO else Vector2.RIGHT
	face=v
	aim=v
	hand_dir=v
	target_point=pos+v*distance
	var extra:=third and catch!=0
	var type:=2 if third else 1
	event("strike",m,v,radius,type)
	match route:
		0:
			var n:=3 if third else 2
			var side:=v.orthogonal()
			for k in n:
				var lane:=float(k)-(n-1)*.5
				var start:=pos+side*lane*43.-v*17.
				var end:=pos+v*clampf(distance+131.,252.,radius+65.)+side*lane*17.
				var bend:=side*lane*(78 if third else 51)
				blades.append(FlyingBlade.new(start,end,bend,k,striker,swing_step,dmg/(1.61*n)))
		1:
			mail=.32 if third else .105
			lunge=clampf(distance-50.,8.,71.)
		2:
			lunge=clampf(distance-65.,8.,58.)
		3:
			var point:=fit(target_point+((bp.direction_to(pos)*22. if first==-1 else -v*12.)))
			ghosts.append([.166,point,third,(176. if third else 128.)*arc_size,dmg])
			event("call",point,v,0.,type)
	if route in [0,3] and !extra: return
	var first_hit:=m
	for i in range(-1 if boss else 0,CAP):
		if i>=0 and life[i]<=0: continue
		var a:=loc(i)-pos
		var reach:=radius+(43 if i<0 else 0)
		if a.length_squared()>reach*reach: continue
		var u:=a.normalized()
		var ok:=false
		match route:
			1: ok=third or u.dot(v)>-.33 or a.length()<87.
			2: ok=third or u.dot(v)>.06 or a.length()<73.
		if !ok and !extra: continue
		var force:float=(478. if third else 212.) if route==1 else (293. if third else 148.)
		var mult:=1. if ok else 0.
		if extra: mult+=.55 if catch==1 else .60
		if targets==0 or (i==first and !boss): first_hit=loc(i)+Vector2.UP*(66. if i<0 else 31.)
		damage(i,dmg*mult,u*force,type)
		targets+=1
	if targets:
		if route==2: hp=minf(mh,hp+(.39 if third else .13))
		if route==1 and third: mp=minf(100.,mp+1.65)
		if extra: event("relic",pos,v,catch)
		event("contact",first_hit,aim,targets,type)
		strikes_landed+=1

func command(index:int,stick:=Vector2.ZERO):
	if outcome!=0 or draft: return
	if index==0:
		if dash>0 or cast>=0 or cd>0: return
		if mp<cost:
			say("灵力不足   ·   需 %d 点"%ceili(cost),.78)
			return
		mp-=cost
		fly=false
		cd=8.2 if mode!=2 else 4.8
		cast=0
		focus=pos
		var target:=nearby(577,pos)
		if target!=-2: face=pos.direction_to(loc(target))
		if face==Vector2.ZERO: face=Vector2.RIGHT
		cast_dir=face
		if route==0: blades.clear()
		if route==1: mail=1.7
		if target!=-2:
			var advance:float=[144.,0.,113.,172.][route]
			focus=pos+(loc(target)-pos).limit_length(advance)
		if route==2: lunge=pos.distance_to(focus)
		atk=.5
		delayed=false
		swing=0
		guard=maxf(guard,.48)
		event("cast",pos,face)
	elif index==1 and evade<=0 and dash<=0:
		dash=.237
		if delayed:
			delayed=false
			swing=0.
			striker=maxi(0,striker-1)
			atk=.2
		evade=dodge_cd
		perfect=false
		dash_dir=stick.normalized() if stick.length_squared()>.02 else -face
		if dash_dir==Vector2.ZERO: dash_dir=Vector2.LEFT
		event("dash",pos,dash_dir)
	elif index==2 and !fly and stage>0 and mp>=16 and !fly_empty and dash<=0 and cast<0:
		mp-=7.
		fly=true
		event("flight",pos,face)

func wave_pulse(r:float,base:float,pull:float,final:bool):
	var drain:=0.
	for i in range(-1,CAP):
		if (i<0 and !boss) or (i>=0 and life[i]<=0.): continue
		var dv:=loc(i)-focus
		if dv.length_squared()>r*r: continue
		if route==3 and !final and i>=0: snare[i]=.70
		var hit:=base*ult_power
		if i>=0 and !final: hit=minf(hit*.25,maxf(0.,(life[i]-1.)/power))
		if i>=0 and final and route==2 and drain<8.:
			var amount:=minf(8.-drain,.39)
			hp=minf(mh,hp+amount)
			drain+=amount
		if route==1 and !final and i>=0 and cast>=.74: airborne[i]=.42
		damage(i,hit,dv.normalized()*pull,3 if final else 1)
	event("burst" if final else "pulse",focus,face,r)

func update_cast(dt:float):
	var pre:=cast
	cast+=dt
	if route==2 and dash<=0 and pre>=.19 and pre<.41: pos=pos.move_toward(focus,dt*652.)
	if pre<.42 and cast>=.42:
		wave_pulse([436.,319.,412.,428.][route],[35.,21.,28.,32.][route],[-288.,194.,-290.,-394.][route],false)
	if pre<.78 and cast>=.78:
		wave_pulse(427.,[42.,31.,42.,40.][route],[-540.,-362.,-435.,-622.][route],false)
	if pre<1.04 and cast>=1.04:
		wave_pulse(462.,[163.,214.,174.,166.][route],[744.,1030.,891.,536.][route],true)
		if route==1: guard=maxf(guard,.65)
	if cast>=1.68: cast=-1


func missile(from:Vector2,dir:Vector2,speed:float,heavy:bool=false):
	if shots.size()<54:
		shots.append([from,dir*speed,2.6,heavy])

func move_army(dt:float):
	# Staggered spatial bins, fixed neighbourhood budget per monster.
	grid.fill(-1)
	for i in CAP:
		if life[i]<=0: continue
		var v:=mobpos[i]
		var key:=int(v.x/32.)+int(v.y/32.)*64
		nxt[i]=grid[key]
		grid[key]=i
	archer_cd-=dt
	
	for i in CAP:
		if life[i]<=0: continue
		var p:=mobpos[i]
		oldmob[i]=p
		var r:=race[i]
		airborne[i]=maxf(0.,airborne[i]-dt)
		snare[i]=maxf(0.,snare[i]-dt)
		var dir:=pos-p
		var dis:=dir.length()
		dir=dir/maxf(dis,.01)
		flash[i]=maxf(0.,flash[i]-dt)
		if (i+frame)%3==0:
			var force:=Vector2.ZERO
			var sx:=int((p.x+16.)/32.)
			var sy:=int((p.y+16.)/32.)*64
			for j in 4:
				var n:=grid[sx+sy-(j&1)-(j>>1)*64]
				var cap:=0
				while n>=0 and cap<5:
					if i!=n:
						var dif:=p-mobpos[n]
						var d2:=dif.length_squared()
						if d2<814. and d2>.01:
							force+=dif*(29./sqrt(d2)-1.)
					n=nxt[n]
					cap+=1
			sep[i]=(force*6.1).limit_length(154.)
		var dv:=dir*pace[i]
		if r==2:
			if dis<305: dv=dir*clampf((dis-249.)*1.42,-68.,85.)+dir.orthogonal()*(25. if i%2 else -25.)
			if tele[i]>0:
				tele[i]-=dt
				dv*=.18
				if tele[i]<=0:
					missile(p,p.direction_to(sights[i]),293+stage*32)
					tele[i]=-2.85
			else:
				tele[i]+=dt
				if tele[i]>=0:
					tele[i]=0
					if dis<510 and archer_cd<=0:
						tele[i]=.6
						sights[i]=pos+motion*29.
						archer_cd=.32 if !boss else .57
		else:
			if tele[i]>0:
				tele[i]-=dt
				dv*=.27
				if tele[i]<=0:
					if dis<74 and airborne[i]<=0:
						injure([13.,18.,0.,21.][r]+stage*2.6,p,0)
					tele[i]=-.94
			else:
				tele[i]=minf(0.,tele[i]+dt)
				if dis<48 and tele[i]==0:
					tele[i]=.21 if r==0 else .32
				if dis<29: dv=dir*(-45.)
				if r==3 and dis<238 and dis>66: dv*=1.46
		if snare[i]>0: dv*=.18
		if airborne[i]>.0:
			dv=Vector2.ZERO
			tele[i]=-.25
		if flash[i]>0: dv*=.18
		mobpos[i]=fit(p+(dv+sep[i]+impart[i])*dt)
		impart[i]*=.79
	for j in range(shots.size()-1,-1,-1):
		var a:Array=shots[j]
		a[0]+=a[1]*dt
		a[2]-=dt
		var u:Vector2=a[0]
		if route==0 and flight_cd<=0. and (cast<0 or cast>1.15) and !a[3] and u.distance_squared_to(pos)<99.*99.:
			event("intercept",u,-a[1].normalized())
			flight_cd=4.55
			deflects+=1
			shots.remove_at(j)
		elif u.distance_squared_to(pos)<(1240 if a[3] else 783):
			injure(23.+stage*2. if a[3] else 13.+stage*2.,u,2 if a[3] else 1)
			shots.remove_at(j)
		elif a[2]<=0 or !u.is_equal_approx(fit(u)):
			shots.remove_at(j)

func boss_start():
	boss=true
	phase=1
	sequence=0
	bmode=0
	bmax=[2850.,4600.,6500.][stage]
	bh=bmax
	bp=fit(pos+Vector2(340 if pos.x<MID.x else -340,-95 if pos.y>MID.y else 95))
	prev_bp=bp
	facets=0.
	fall_power=0.
	timer=.96
	open=0
	bflash=0
	shots.clear()
	say(BOSSES[stage]+"   ·   大将现身",1.5)
	event("arrival",bp)

func boss_plan():
	# Committed tells. Each phase learns another pattern.
	var deck:=[]
	match stage:
		0: deck=[[0,1,0],[0,2,1],[3,1,2,0]][phase-1]
		1: deck=[[1,0],[1,3,0],[1,2,0,3,1]][phase-1]
		2: deck=[[1,0,2],[2,1,0,3],[3,1,0,2,1,2]][phase-1]
	kind=deck[sequence%deck.size()]
	if kind==0 and bp.distance_to(pos)>266: kind=1
	sequence+=1
	bmode=1
	bdir=bp.direction_to(pos)
	if bdir==Vector2.ZERO: bdir=Vector2.LEFT
	origin=bp
	brange=[235.,490.,207.,132.][kind]
	dest=fit(bp+bdir*minf(brange,bp.distance_to(pos)+94.))
	wind=[.68,.78,.94,1.04][kind]-.049*(phase-1)-.019*stage
	timer=wind
	marks.clear()
	marks.append(pos)
	if kind==3:
		for j in phase+1: marks.append(fit(pos+Vector2.from_angle(j*TAU/(phase+1)+sequence)*205))
	event("cue",bp,bdir,kind)

func boss_hit():
	var d:=pos-origin
	var amount:=26.+3.2*stage+2.6*phase
	var tagged:=false
	match kind:
		0: tagged=d.length()<brange and (d.normalized().dot(bdir)>.09 or d.length()<60)
		1: tagged=Geometry2D.get_closest_point_to_segment(pos,origin,dest).distance_squared_to(pos)<63.*63.
		2: tagged=d.length()<brange
		3:
			for v in marks:
				if v.distance_squared_to(pos)<brange*brange: tagged=true
	if tagged: injure(amount,origin,2)
	event("smash",origin,bdir,kind,brange)
	if phase>=2 and kind==2:
		for i in 10: missile(origin,Vector2.from_angle(i*TAU/10.+sequence),235.,true)
	if phase>=3 and (kind==0 or kind==3):
		for i in 5: missile(origin,bdir.rotated((i-2)*.28),335.,true)

func boss_step(dt:float):
	if bh<=0:
		event("victory",bp,bdir)
		score+=2400
		defeated+=1
		shots.clear()
		boss=false
		if stage>=2:
			outcome=1
			return
		stage+=1
		hp=minf(mh,hp+mh*elixir)
		mp=100
		power+=.12
		wave_k=0
		killgate=0
		guard=1.2
		forced=true
		say(["","筑基 · 长按闪避御剑","元婴 · 长按闪避遁光"][stage],3.)
		return
	var target_phase:=3 if bh/bmax<.35 else 2 if bh/bmax<.7 else 1
	if target_phase>phase:
		phase=target_phase
		sequence=0
		say(BOSSES[stage]+"   ·   "+("变招 · 破势" if phase==2 else "入魔 · 连环变招"),1.26)
		event("arrival",bp)
	timer-=dt
	bflash=maxf(bflash-dt,0.)
	open=maxf(open-dt,0.)
	if bmode==0:
		bdir=bp.direction_to(pos)
		if pos.distance_to(bp)>105:
			bp=fit(bp+bdir*dt*(170+phase*34+stage*15))
		if timer<=0: boss_plan()
	elif bmode==1:
		if timer<=0:
			bmode=2
			timer=.21
			boss_hit()
	elif bmode==2:
		if kind==1: bp=origin.lerp(dest,1.-pow(clampf(timer/.21,0.,1.),2.))
		if timer<=0:
			bmode=3
			timer=.59-.082*phase
	elif timer<=0:
		bmode=0
		timer=.52-.087*phase

func value(id:int,grade:int)->float:
	if id>=12: return 1.
	var f:float=[1.,1.17,1.4,1.68,2.0][grade]
	return [9.,28.,1.,8.,4.,10.,6.,.5,7.,20.,10.,12.][id]*f

func detail(id:int,grade:int)->String:
	if id>=12: return ["额外伤害 55%","追击伤害 60%"][id-12]
	return BONUS[id]%value(id,grade)

func roll():
	draft=true
	cards.clear()
	var picks:=[]
	var lucky:=forced
	forced=false
	while cards.size()<3:
		var odds:=rng.randf()
		var grade:=4 if odds<.024 else 3 if odds<.118 else 2 if odds<.32 else 1 if odds<.63 else 0
		if lucky: grade=mini(4,grade+1)
		var id:=rng.randi_range(0,11)
		if grade==4 and catch==0 and rng.randf()<.68: id=rng.randi_range(12,13)
		if id==11 and stage==2: continue
		if id==6 and ward>=.5 or id==4 and cost<=22 or id==5 and dodge_cd<=.94: continue
		if picks.has(id): continue
		picks.append(id)
		cards.append([id,grade])
	event("draft",pos)

func choose(k:int):
	if !draft or k<0 or k>=cards.size(): return
	var card:Array=cards[k]
	var id:int=card[0]
	var a:=value(id,card[1])
	match id:
		0: power+=a/100.
		1:
			mh+=a
			hp+=a
		2: recovery+=a
		3: tempo+=a/100.
		4: cost=maxf(22.,cost-a)
		5: dodge_cd=maxf(.94,dodge_cd-a/53.)
		6: ward=minf(.5,ward+a/100.)
		7: regen+=a
		8: move_speed+=a*2.9
		9: ult_power+=a/100.
		10: arc_size+=a*.01
		11: elixir+=a*.01
		12,13: catch=id-11
	bag.append(card)
	draft=false
	level+=1
	hp=minf(hp+10,mh)
	guard=maxf(.65,guard)
	if note<=0: say("习得   ·   "+BLESS[id],1.2)

func tick(stick:Vector2):
	if outcome!=0 or draft: return
	var dt:=DT
	prev_pos=pos
	prev_bp=bp
	frame+=1
	flight_cd=maxf(0.,flight_cd-dt)
	counter_cd=maxf(0.,counter_cd-dt)
	fall_power=maxf(0.,fall_power-dt*2.7)
	mail=maxf(0.,mail-dt)
	t=frame*dt
	spark_count=0
	motion=stick.limit_length()
	evade=maxf(0.,evade-dt)
	guard=maxf(0.,guard-dt)
	flinch=maxf(0.,flinch-dt)
	dash=maxf(0.,dash-dt)
	cd=maxf(0.,cd-dt)
	note=maxf(0.,note-dt)
	atk-=dt
	if chain>0:
		chain-=dt
		if chain<=0: streak=0
	hp=minf(mh,hp+regen*dt)
	if fly:
		mp=maxf(0.,mp-dt*(22 if stage==1 else 26))
		if mp<=0:
			fly=false
			fly_empty=true
	else: mp=minf(100.,mp+recovery*dt*(1.6 if mode==2 else 1.))
	if dash>0:
		pos=fit(pos+dash_dir*dt*781.)
	elif flinch>.07:
		pos=fit(pos+hurt_dir*124.*dt)
	else:
		var speed:=move_speed*(1. if cast<0 or cast>1.08 else .37)
		if fly: speed*=1.47 if stage==1 else 1.92
		pos=fit(pos+motion*dt*speed)
	if cast>=0: update_cast(dt)
	if swing>0:
		swing=maxf(0.,swing-dt)
		if delayed and swing<=swing_width-HIT_TIME[route]: release()
	if atk<=0 and dash<=0 and (cast<0 or cast>=1.19) and swing<=0:
		var target:=nearby(RANGE[route]*arc_size+(34. if boss else 0.),pos)
		if target!=-2:
			aim=pos.direction_to(loc(target))
			face=aim
			swing_step=striker%3
			striker+=1
			swing_width=minf(.31,STRIDE[route]/tempo)
			swing=swing_width
			lunge=clampf(pos.distance_to(loc(target))-52.,8.,71.)
			delayed=true
			atk=STRIDE[route]/tempo
		else: atk=.075
	if route==0 and blades.size(): flying(dt)
	if route==3 and ghosts.size(): summons(dt)
	respawn(dt)
	if !boss or bh>0: move_army(dt)
	if boss and outcome==0: boss_step(dt)
	if mode==0 and !boss and outcome==0:
		var gate:int=[85,190,360,508,662,865,1110][mini(6,track)]
		if track<7 and kills>=gate: waiting=true
		if (waiting or forced) and cast<0 and dash<=0:
			if waiting: track+=1
			waiting=false
			roll()

