extends Node2D
const War=preload("res://code/war.gd")
const BLUE=Color("65f5fe")
const GOLD=Color("ffcf80")
const IVORY=Color("fff3d2")
const TINT=[Color("6dffde"),Color("ffbe50"),Color("ff544c"),Color("aaafff")]
const QUAL=[Color("e9e7d8"),Color("82f8be"),Color("76ceff"),Color("e0aaff"),Color("ffbe54")]
const O=Vector2.ZERO
const UP=Vector2.UP
var art:Dictionary={}
var sz:=Vector2(1280,720)
var ft:Font
var w:War
var tint:Color=BLUE
var clock:=0.
var low:=false
var render_factor:=1.

func a(c:Color,k:float)->Color:
	return Color(c,clampf(k,0.,1.))

func icon(key:String,p:Vector2,box:Vector2,col:=Color.WHITE,angle:=0.,flip:=false):
	if col.a<=.001 or box.x<.05 or box.y<.05: return
	var tex:Texture2D=art[key]
	if angle==0. and !flip:
		draw_texture_rect(tex,Rect2(p-box*.5,box),false,col)
	else:
		draw_set_transform(p,angle,Vector2(-1 if flip else 1,1))
		draw_texture_rect(tex,Rect2(-box*.5,box),false,col)
		draw_set_transform(O)

func halo(p:Vector2,r:float,c:Color,scale_y:=1.):
	icon("halo",p,Vector2(r*2,r*2*scale_y),c)

func glint(p:Vector2,r:float,c:Color,angle:=0.):
	icon("spark",p,Vector2.ONE*r*3.2,c,angle)

func line_text(text:String,p:Vector2,n:int,col:=IVORY,align:=0,outline:=4):
	var x:=p.x
	if align!=1: x-=ft.get_string_size(text,HORIZONTAL_ALIGNMENT_LEFT,-1,n).x*(1. if align==-1 else .5)
	var at:=Vector2(roundf(x),roundf(p.y+n*.36))
	if outline and (render_factor>.55 or n>=24): draw_string_outline(ft,at,text,HORIZONTAL_ALIGNMENT_LEFT,-1,n,outline,Color(.018,.023,.047,col.a*.92))
	draw_string(ft,at,text,HORIZONTAL_ALIGNMENT_LEFT,-1,n,col)

func ring(p:Vector2,r:float,k:float,c:Color,width:=1.4,st:=0.,arc:=TAU):
	if r<.5 or c.a<=0: return
	draw_set_transform(p,0.,Vector2(1,k))
	draw_arc(O,r,st,st+arc,26 if low or r<60 else 62,c,width,!low)
	draw_set_transform(O)

func beam(p:Vector2,q:Vector2,c:Color,z:=1.5):
	draw_line(p,q,a(c,c.a*.24),z*5)
	draw_line(p,q,c,z,!low)

func stripe(p:Vector2,q:Vector2,k:float,col:Color):
	var normal=(q-p).normalized().orthogonal()*k
	draw_colored_polygon(PackedVector2Array([p+normal,q+normal,q-normal,p-normal]),col)
	draw_line(p+normal,q+normal,a(col,.86),2.)
	draw_line(p-normal,q-normal,a(col,.86),2.)

func bolt(p:Vector2,q:Vector2,n:float,c:Color):
	var points:=PackedVector2Array([p])
	var vec:=(q-p).orthogonal()
	for j in range(1,10):
		points.append(p.lerp(q,j*.1)+vec*sin(n*3.7+j*16.52)*.057)
	points.append(q)
	draw_polyline(points,a(c,c.a*.3),7)
	draw_polyline(points,c,2.5)
	draw_polyline(points,a(Color.WHITE,c.a),1.2,true)

func brush_arc(p:Vector2,ang:float,r:float,span:float,k:float,c:Color,squash:=1.):
	if r<1 or c.a<.005: return
	var body:=PackedVector2Array()
	var points:=PackedVector2Array()
	for j in range(21):
		var d:=j*.05
		var u:=Vector2.from_angle((d-.5)*span)
		var thick:=sin(d*PI)*k
		var v:=Vector2(u.x,u.y*squash).rotated(ang)
		var outer:=p+v*r
		var q:=p+v*(r-thick)
		if j>0 and j<20: body.insert(0,q)
		points.append(outer)
	body.append_array(points)
	draw_colored_polygon(body,a(c,c.a*.74))
	draw_polyline(points,a(c,c.a*.55),6)
	draw_polyline(points,a(IVORY,c.a),2.5,!low)

