extends SceneTree
const War=preload("res://code/war.gd")
func _init():
	var args=OS.get_cmdline_user_args()
	var h=int(args[0]) if args else 0
	var n=int(args[1]) if args.size()>1 else 1
	var mode=int(args[2]) if args.size()>2 else 0
	var start=int(args[3]) if args.size()>3 else 1
	var overall:=Time.get_ticks_usec()
	for i in range(start,start+n):
		var w=War.new(h,mode,i+708)
		w.silent=true
		var d=Vector2.RIGHT
		var dodge:=0
		var rnd=RandomNumberGenerator.new()
		rnd.seed=i*5326
		var casts:=0
		var ability:=rnd.randf_range(.35,.76)
		var nd=0.0
		var samples=[]
		while w.outcome==0 and w.frame<(2100 if mode==2 else 14400):
			if w.draft: w.choose(rnd.randi_range(0,2))
			if w.frame%5==0:
				var aim:Vector2=w.bp if w.boss else w.MID
				var delta=aim-w.pos
				d=delta.normalized()
				if d.length()<.2: d=Vector2.RIGHT
				var radius:int=[185,93,118,183][h] if w.boss else 227
				d=(d*clamp((delta.length()-radius)/68.,-1.,1.)+d.orthogonal()*sign(cos(i))).normalized()
				if fmod(w.t,8.7)>6.75: d=Vector2.ZERO
				if w.boss and w.bmode==1 and w.timer<=.20 and w.sequence!=dodge:
					dodge=w.sequence
					if rnd.randf()<ability: w.command(1,d)
				if !w.boss and w.t>=nd:
					nd=w.t+rnd.randf_range(3.1,6.7)
					w.command(1,d)
				if w.cd<=0 and w.mp>=w.cost and (w.count>18 or (w.boss and w.pos.distance_to(w.bp)<302)):
					w.command(0)
					if w.cd>0: casts+=1
			var mark=Time.get_ticks_usec()
			w.tick(d)
			if mode==2: samples.append(Time.get_ticks_usec()-mark)
		if samples:
			samples.sort()
			print("P50/P95/P99 microseconds ",samples[1050]," ",samples[1995]," ",samples[2079])
		print("RUN ",[h,i,w.outcome,w.stage,w.kills,int(w.bh),roundi(w.t),roundi(w.hp),w.damage_sources,w.peak,casts])
	print("MS ",(Time.get_ticks_usec()-overall)/1000)
	quit()
