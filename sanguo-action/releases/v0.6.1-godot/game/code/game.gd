extends "res://code/world.gd"
const Hud=preload("res://code/hud.gd")
var hud
var hero:=0
var paused:=false
var mode:=0
var sound:=true
var quality:=0
var stick_time:=0.
var anchor:=Vector2.ZERO
var finger:=-1
var second:=-1
var axis:=Vector2.ZERO
var delta_sum:=0.
var perf_sum:=0.
var perf_frames:=0
var bad_frames:=0
var pool:Array[AudioStreamPlayer]=[]
var music:AudioStreamPlayer
var sounds:Dictionary={}
var sound_index:=0
var playing:=false
var cinema:=false
var fps_log:Array=[]
var args:PackedStringArray
var capture:=false
var bench:=false
var demo:=false
var ticks:=0
var qa:=false
var qt:=0
var inputlock:=0.
var last_slash:=0.
var samples:Array=[]
var buffered:=0.
var quickcast:=0.
var peak_count:=0
var sum_frame:=0.
var horde_frames:=0
var victory_lock:=0.
var last_haptic:=-1.
var fps_min:=1000
var auto_low_cool:=0.
const PREFS="user://choices.cfg"

func load_choices():
	if qa: return
	var cfg:=ConfigFile.new()
	if cfg.load(PREFS)!=OK: return
	hero=clampi(int(cfg.get_value("play","hero",0)),0,3)
	sound=bool(cfg.get_value("play","audio",true))
	calm=bool(cfg.get_value("play","gentle",false))
	quality=clampi(int(cfg.get_value("play","quality",0)),0,2)
	low=quality==2

func persist():
	if qa: return
	var cfg:=ConfigFile.new()
	cfg.set_value("play","hero",hero)
	cfg.set_value("play","audio",sound)
	cfg.set_value("play","gentle",calm)
	cfg.set_value("play","quality",quality)
	cfg.save(PREFS)

func rumble(millis:int):
	if calm or OS.get_name()!="Android" or clock-last_haptic<.14: return
	last_haptic=clock
	Input.vibrate_handheld(millis,.48)

func dodge_now():
	if w and !w.outcome and !paused and !w.draft:
		if w.evade>0. and w.evade<=.15: buffered=.17
		else:
			w.command(1,axis)
			buffered=0.

func cast_now():
	if w and !w.outcome and !paused and !w.draft:
		if (w.cd>0 and w.cd<.2) or w.dash>0: quickcast=.30
		else:
			w.command(0)
			quickcast=0.


# Reduce raster costs only. Screen and touch math remain in logical units.
var paint_tier:=0
var slow_samples:=0
var restore_time:=0.
func set_tier(level:int):
	if paint_tier==level: return
	paint_tier=level
	render_factor=[1.,.75,.5][level]
	get_window().content_scale_size=Vector2i(1280*render_factor,720*render_factor)
	if hud:
		hud.scale=Vector2.ONE*render_factor
		hud.render_factor=render_factor
		hud.queue_redraw()
	if screen: screen.scale=Vector2.ONE*render_factor
	if OS.has_feature("web"):
		JavaScriptBridge.eval("window.warScale="+str(render_factor),true)
	sz=get_viewport_rect().size/render_factor
	if w:
		view(0.)
		queue_redraw()

func _ready():
	get_tree().auto_accept_quit=false
	randomize()
	Engine.max_fps=60
	args=OS.get_cmdline_user_args()
	qa=OS.is_debug_build() and args.size()>0
	load_choices()
	ft=load("res://assets/song.otf")
	for name1 in ["field","logo","sun","spark","halo","blade","seal","minions"]:
		art[name1]=load("res://assets/"+name1+(".png" if name1 in ["spark","halo","blade","seal","minions"] else ".webp"))
	for key in ["avatar","claw","wight","soul","zhao","guan"]:
		art[key]=load("res://assets/"+key+".png")
	for prefix in ["face","act","arm","hero","vfx","it","boss"]:
		for i in (14 if prefix=="it" else 12 if prefix=="boss" else 4):
			art[prefix+str(i)]=load("res://assets/"+prefix+str(i)+".webp")
	for key in ["hit","boom","chime","warning","dash","atk0","atk1","atk2","atk3","cast0","cast1","cast2","cast3","impact0","impact1","impact2","impact3","block"]:
		sounds[key]=load("res://assets/"+key+".ogg")
	for j in 10:
		var play:=AudioStreamPlayer.new()
		add_child(play)
		pool.append(play)
	music=AudioStreamPlayer.new()
	music.stream=load("res://assets/song.ogg")
	music.volume_db=-14.
	music.finished.connect(restart_music)
	add_child(music)
	setup_screen()
	hud=Hud.new()
	hud.art=art
	hud.ft=ft
	add_child(hud)
	if qa:
		capture=args.has("capture")
		demo=args.has("demo")
		bench=args.has("bench")
		if args.has("quiet"): sound=false
		if args.has("low"): quality=2
		if capture or demo:
			hero=int(args[1]) if args.size()>1 else 0
			if args.has("high"): quality=1
			if hero>=0: begin(3)
			else: hero=0
		if bench:
			hero=int(args[1])
			begin(2)
			if args.has("tiny"): set_tier(2)
			Engine.max_fps=0
		if args.has("inputtest"): call_deferred("input_test")

func stop_audio():
	if music: music.stop()
	for voice in pool: voice.stop()

func _exit_tree():
	stop_audio()
	pool.clear()
	if hud: hud.g=null

func restart_music():
	if sound and playing: music.play()

func snd(name1:String,db:=0.,rate:=1.):
	if !sound or !sounds.has(name1): return
	var pl:=pool[sound_index]
	sound_index=(sound_index+1)%pool.size()
	pl.stop()
	pl.stream=sounds[name1]
	pl.volume_db=db-5.
	pl.pitch_scale=rate
	pl.play()

func reset_input():
	buffered=0.
	quickcast=0.
	finger=-1
	second=-1
	axis=O
	stick_time=0.
	if w:
		w.fly=false
		w.fly_empty=false

func quality_text()->String:
	return (["自动 · 流畅" if low else "自动画质","精致画质","流畅画质"])[quality]

func begin(trial:int):
	music.volume_db=-14.
	reset_input()
	mode=trial
	persist()
	scales.visible=false
	slow_samples=0
	restore_time=0.
	var start_low:=quality==2 or (OS.has_feature("web") and quality==0 and trial==2)
	set_tier(1 if start_low else 0)
	peak_count=0
	sum_frame=0.
	horde_frames=0
	perf_sum=0.
	perf_frames=0
	fps_min=1000
	auto_low_cool=0.
	alpha=1.
	recoil=0.
	victory_lock=0.
	w=War.new(hero,trial,797 if qa else 0)
	paused=false
	effects.clear()
	cam=War.MID
	tint=TINT[hero]
	delta_sum=0.
	harm=0.
	white=0.
	freeze=0.
	tear=0.
	trauma=0.
	sz=get_viewport_rect().size/render_factor
	inputlock=.13
	low=start_low
	bad_frames=0
	points_fps=60
	playing=true
	last_slash=-1.
	if !music.playing and sound: music.play()
	snd("chime",-4,.88)
	view(0.)
	hud.queue_redraw()
	queue_redraw()

func home():
	w=null
	set_tier(0)
	scales.visible=false
	stop_audio()
	effects.clear()
	position=O
	scale=Vector2.ONE
	screen.visible=false
	playing=false
	paused=false
	music.stop()
	reset_input()
	inputlock=.12
	queue_redraw()
	hud.queue_redraw()

func pause_flip():
	if !w or w.draft or w.outcome!=0: return
	paused=!paused
	music.volume_db=-23 if paused else -14
	reset_input()
	hud.queue_redraw()

func is_fullscreen()->bool:
	return DisplayServer.window_get_mode()==DisplayServer.WINDOW_MODE_FULLSCREEN or DisplayServer.window_get_mode()==DisplayServer.WINDOW_MODE_EXCLUSIVE_FULLSCREEN

func act(code:String):
	if code.is_empty() or inputlock>0: return
	if code.begins_with("hero") and !w:
		hero=int(code.right(1))
		snd("chime",-5,1.+.08*hero)
	elif code.begins_with("card") and w and w.draft:
		w.choose(int(code.right(1)))
		reset_input()
		snd("chime")
		inputlock=.15
	elif code=="full":
		DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED if is_fullscreen() else DisplayServer.WINDOW_MODE_FULLSCREEN)
	elif code=="start": begin(0)
	elif code=="duel": begin(1)
	elif code=="horde": begin(2)
	elif code=="sound":
		sound=!sound
		if !sound:
			music.stop()
			for p in pool: p.stop()
		else:
			snd("chime")
			restart_music()
	elif code=="calm": calm=!calm
	elif code=="quality":
		quality=(quality+1)%3
		low=quality==2
		bad_frames=0
		auto_low_cool=0.
		slow_samples=0
		if w:
			set_tier(1 if low else 0)
			if paused: queue_redraw()
	elif code=="pause" or code=="resume": pause_flip()
	elif code=="retry": begin(mode)
	elif code=="home": home()
	if code in ["quality","sound","calm"]: persist()
	hud.queue_redraw()

func _notification(what):
	if what==NOTIFICATION_WM_CLOSE_REQUEST:
		stop_audio()
		get_tree().quit()
	elif what==NOTIFICATION_WM_GO_BACK_REQUEST:
		if w and !paused and !w.draft and !w.outcome: pause_flip()
		elif w and (paused or w.outcome!=0): home()
		elif !w: get_tree().quit()
	elif what==NOTIFICATION_APPLICATION_FOCUS_OUT or what==NOTIFICATION_APPLICATION_PAUSED:
		if !is_node_ready(): return
		if w and !paused and !w.draft and !w.outcome and !qa: pause_flip()
		else: reset_input()

func _input(event):
	if !hud: return
	if event is InputEventKey and !event.echo:
		if event.pressed and event.keycode==KEY_ESCAPE:
			if w and w.outcome: home()
			elif w: pause_flip()
		elif w and w.draft and event.pressed and event.keycode in [KEY_1,KEY_2,KEY_3]:
			act("card"+str(event.keycode-KEY_1))
		elif w and !paused:
			if event.pressed and event.keycode in [KEY_SPACE,KEY_J]: cast_now()
			if event.keycode in [KEY_SHIFT,KEY_K]:
				if event.pressed:
					dodge_now()
					second=848
					stick_time=0.
				else:
					second=-1
					w.fly=false
					w.fly_empty=false
		elif !w and event.pressed:
			if event.keycode==KEY_ENTER: begin(0)
			if event.keycode in [KEY_1,KEY_2,KEY_3,KEY_4]: act("hero"+str(event.keycode-KEY_1))
	if event is InputEventScreenTouch:
		var id:int=event.index
		var p:Vector2=event.position/render_factor
		if !event.pressed or event.canceled:
			if id==finger:
				finger=-1
				axis=O
			if id==second:
				second=-1
				if w:
					w.fly=false
					w.fly_empty=false
			return
		var name1:String=hud.find_action(p)
		if !name1.is_empty():
			act(name1)
			return
		if !w or w.draft or w.outcome or paused: return
		if p.distance_to(hud.ult)<93 and p.distance_to(hud.ult)<p.distance_to(hud.dodge)+10.:
			cast_now()
		elif p.distance_to(hud.dodge)<84:
			dodge_now()
			second=id
			stick_time=0.
		elif p.x<sz.x*.58 and finger<0:
			finger=id
			anchor=hud.stick if p.distance_to(hud.stick)<112 else p
			axis=((p-anchor)/62.).limit_length()
	if event is InputEventScreenDrag and event.index==finger:
		axis=((event.position/render_factor-anchor)/62.).limit_length()

func react():
	for e in w.events:
		var tag:String=e[0]
		var v:Vector2=e[2]
		arc_event(e)
		match tag:
			"contact":
				stop_dir=v
				var heavy:bool=e[4]>=2
				trauma=maxf(trauma,(6.3 if hero==1 else 3.55) if heavy else (2.8 if hero==1 else .96))
				if heavy: recoil=.78
				if clock-last_slash>.132:
					last_slash=clock
					if heavy or w.boss or hero==1:
						freeze=maxf(freeze,(.046 if hero==1 else .024) if heavy else (.019 if hero==1 else .008))
					if heavy and hero in [1,2]: rumble(18)
					snd("impact"+str(hero),.3 if heavy else -4.3,randf_range(.953,1.105))
			"block","intercept","shatter":
				snd("block",1.2 if tag=="shatter" else -1.,.84 if tag=="block" else 1.12)
				trauma=maxf(trauma,3.1)
				freeze=maxf(freeze,.03)
				stop_dir=v
				rumble(15)
			"dash","flight": snd("dash",-3)
			"strike": snd("atk"+str(hero),-5.,randf_range(.91,1.05))
			"parry":
				snd("chime",1.,1.25)
				freeze=.043
				tear=.49
				tear_at=w.pos
				tear_dir=w.dash_dir
				tear_level=1.
			"cue": snd("warning",-4.)
			"cast": snd("cast"+str(hero),2.)
			"pulse":
				freeze=maxf(freeze,.018)
				trauma=maxf(trauma,3.4)
				snd("impact"+str(hero),-1.,1.19)
			"burst","victory":
				tear=.59
				tear_at=e[1]
				tear_dir=Vector2.RIGHT.rotated(-.18 if v.x>=0 else .18)
				tear_level=1. if tag=="victory" or hero==2 else .65 if hero==0 else .38
				recoil=1.27
				rumble(35)
				freeze=.068
				stop_dir=v
				trauma=12.
				white=1.
				snd("boom",3.,[1.02,.84,1.09,.76][hero])
			"wound":
				harm=1.
				trauma=maxf(trauma,4.)
				snd("hit",1.,.7)
			"smash":
				trauma=maxf(trauma,5.1)
				snd("boom",-5.,1.13)
			"arrival": snd("warning",1.)
			"draft":
				snd("chime")
				inputlock=.23
				reset_input()
	w.events.clear()
	if effects.size()>(64 if low else 124): effects=effects.slice(-47 if low else -92)

func _process(d:float):
	clock+=d
	ticks+=1
	inputlock=maxf(0.,inputlock-d)
	if qa and (capture or demo or bench): test_frame(d)
	if !w:
		if ticks%20==0 or sz!=get_viewport_rect().size/render_factor: hud.queue_redraw()
		sz=get_viewport_rect().size/render_factor
		return
	sz=get_viewport_rect().size/render_factor
	if victory_lock>0:
		victory_lock-=d
		tear=maxf(0.,tear-d)
		white=maxf(0.,white-d*6.)
		trauma=maxf(0.,trauma-d*31.)
		for fx in effects: fx[1]=minf(fx[1]+d,fx[2])
		view(d)
		queue_redraw()
		hud.queue_redraw()
		return
	if paused or w.draft or w.outcome:
		if hud.sz!=sz: hud.queue_redraw()
		if w.outcome and (!hud.terminal or ticks%10==0): hud.queue_redraw()
		if screen.visible: screen.visible=false
		return
	var dt:=minf(.099,d)
	perf_sum+=d
	perf_frames+=1
	auto_low_cool=maxf(0.,auto_low_cool-d)
	restore_time=maxf(0.,restore_time-d)
	peak_count=maxi(peak_count,w.active_count)
	if w.t>.65:
		sum_frame+=d
		horde_frames+=1
	if perf_sum>=.68:
		points_fps=roundi(perf_frames/perf_sum)
		perf_sum=0
		perf_frames=0
		if w.t>1.3: fps_min=mini(fps_min,points_fps)
		if points_fps<46: bad_frames=maxi(0,bad_frames)+1
		elif points_fps>=56: bad_frames=mini(0,bad_frames)-1
		else: bad_frames=0
		if quality!=1:
			if points_fps<14: slow_samples+=2
			elif points_fps<24: slow_samples+=1
			else: slow_samples=0
			if slow_samples>=2 and paint_tier<2:
				set_tier(2)
				restore_time=12.
			elif points_fps<42 and paint_tier==0 and bad_frames>=2:
				set_tier(1)
			elif points_fps>=55 and bad_frames<=-10 and restore_time<=0. and paint_tier>0:
				set_tier(maxi(1 if quality==2 else 0,paint_tier-1))
				restore_time=12.
		if quality==0:
			if bad_frames>=2 or points_fps<=30:
				low=true
				auto_low_cool=9.
			elif bad_frames<=-10 and auto_low_cool<=0.: low=false
	if finger<0 and !qa:
		axis=Vector2(float(Input.is_key_pressed(KEY_D) or Input.is_key_pressed(KEY_RIGHT))-float(Input.is_key_pressed(KEY_A) or Input.is_key_pressed(KEY_LEFT)),float(Input.is_key_pressed(KEY_S) or Input.is_key_pressed(KEY_DOWN))-float(Input.is_key_pressed(KEY_W) or Input.is_key_pressed(KEY_UP))).normalized()
	if second>=0:
		stick_time+=dt
		if stick_time>.3 and !w.fly: w.command(2)
	if buffered>0:
		buffered-=dt
		if w.evade<=0.: dodge_now()
	if quickcast>0:
		quickcast-=dt
		if w.cd<=0. and w.dash<=0: cast_now()
	var game_dt:=maxf(0.,dt-freeze)
	recoil=maxf(0.,recoil-game_dt*8.)
	freeze=maxf(0.,freeze-dt)
	trauma=maxf(0.,trauma-dt*53.)
	harm=maxf(0.,harm-dt*5.5)
	white=maxf(0.,white-dt*8.)
	tear=maxf(0.,tear-game_dt)
	w.slow=low
	for i in range(effects.size()-1,-1,-1):
		effects[i][1]+=game_dt
		if effects[i][1]>=effects[i][2]: effects.remove_at(i)
	delta_sum+=game_dt
	while delta_sum>=War.DT and !w.draft and !w.outcome:
		w.tick(axis)
		delta_sum-=War.DT
		react()
		if freeze>.0 and delta_sum<War.DT*1.4: break
	alpha=clampf(delta_sum/War.DT,0.,1.)
	if w.outcome:
		if w.outcome==1: victory_lock=.42
		reset_input()
		inputlock=.4
		music.volume_db=-21
		snd("chime" if w.outcome==1 else "warning")
	view(dt)
	hud.queue_redraw()
	queue_redraw()


# Developer-only reproducible capture and stress scenarios.
func grab(key:String):
	if DisplayServer.get_name()=="headless": return
	var im:=get_viewport().get_texture().get_image()
	if !im.is_empty():
		im.save_png(ProjectSettings.globalize_path("res://../test/"+key+".png"))

func test_frame(_dt:float):
	if bench:
		var now:=Time.get_ticks_usec()
		if ticks>20:
			fps_log.append((now-qt)*.001)
			samples.append(w.active_count)
		qt=now
		if ticks==26 or ticks==145:
			if ticks==145: w.cd=0.
			if w.cast>=0: w.cast=-1.
			w.command(0)
		axis=Vector2.from_angle(w.t*1.85)*.52
		if ticks==260:
			fps_log.sort()
			samples.sort()
			print("FRAME_MS ",hero," p50=",fps_log[119]," p95=",fps_log[227]," p99=",fps_log[237]," seen=",samples.back()," pop=",w.count," low=",low)
			get_tree().quit()
		return
	if !w:
		if ticks==6: grab("lobby")
		if ticks==10: get_tree().quit()
		return
	if ticks==2 and args.has("boss"):
		begin(1)
	if ticks==2 and args.has("real"): begin(0)
	if ticks==3 and args.has("mob"):
		begin(2)
	if ticks==7 and args.has("tiny"): set_tier(2)
	if ticks==18 and !args.has("plain"): w.command(0)
	if ticks==84: w.command(1,Vector2.RIGHT)
	if capture and ticks in [11,16,31,40,46,51,57,64,86]: grab("play%d-%d"%[hero,ticks])
	if capture and ticks==94: get_tree().quit()
	if demo and ticks>=96: get_tree().quit()

func touch(p:Vector2,idx:=0,down:=true):
	var e:=InputEventScreenTouch.new()
	e.index=idx
	e.position=p*render_factor
	e.pressed=down
	_input(e)

func input_test():
	for k in 5: await get_tree().process_frame
	for i in 4:
		inputlock=0
		touch(hud.hot["hero"+str(i)].get_center())
		assert(i==hero)
	touch(hud.hot["start"].get_center())
	assert(w!=null)
	if args.has("tiny"): set_tier(2)
	for k in 9: await get_tree().process_frame
	touch(hud.stick+Vector2(57,0))
	touch(hud.ult,1)
	assert(axis.x>.8 and w.cast>=0)
	touch(hud.ult,1,false)
	touch(hud.dodge,2)
	assert(w.dash>0.)
	touch(hud.stick,0,false)
	touch(hud.dodge,2,false)
	assert(finger==-1 and second==-1)
	touch(hud.hot["pause"].get_center())
	assert(paused)
	for k in 3: await get_tree().process_frame
	grab("bag")
	touch(hud.hot["resume"].get_center())
	assert(!paused)
	w.roll()
	react()
	hud.queue_redraw()
	for k in 4: await get_tree().process_frame
	grab("offer")
	inputlock=0
	touch(hud.hot["card1"].get_center())
	assert(w.bag.size()==1 and !w.draft)
	w.stage=1
	w.cast=-1
	w.dash=0
	w.evade=0.
	touch(hud.dodge,1)
	for k in 16: await get_tree().process_frame
	assert(w.fly)
	touch(hud.dodge,1,false)
	assert(!w.fly)
	w.outcome=-1
	hud.queue_redraw()
	for k in 4: await get_tree().process_frame
	grab("lose")
	inputlock=0
	touch(hud.hot["home"].get_center())
	assert(!w)
	print("TOUCH_OK")
	get_tree().quit()

