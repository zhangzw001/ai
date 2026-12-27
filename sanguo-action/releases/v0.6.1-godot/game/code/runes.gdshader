shader_type canvas_item;
render_mode unshaded;
uniform float charge=0.;
uniform float sweep=0.;
void fragment() {
	vec4 src=texture(TEXTURE,UV);
	vec2 loc=fract(UV*4.);
	vec2 tile=(loc-vec2(.5,.48))*vec2(24.,33.);
	tile.x+=.5*mod(floor(tile.y),2.);
	vec2 uv=fract(tile);
	float y=uv.y-.57+1.83*(uv.x-.5)*(uv.x-.5);
	float edge=1.-smoothstep(.03,.145,abs(y));
	float flick=.63+.37*cos(7.*loc.y+loc.x*11.-sweep*10.);
	float gloss=pow(max(0.,1.-abs(.5+sin(sweep*6.)*.4-loc.y-.23*(loc.x-.5))*5.),3.);
	float lum=dot(src.rgb,vec3(.35,.54,.11));
	float head=smoothstep(.21,.34,loc.y);
	float body=smoothstep(.045,.25,lum);
	vec3 gold=vec3(1.,.54,.055)*(.3+.44*lum+.47*gloss);
	gold+=vec3(1.,.85,.41)*(.65*edge+.31*gloss+.21*lum);
	COLOR=vec4(gold,src.a*body*charge*head*(.26+.53*flick));
}
