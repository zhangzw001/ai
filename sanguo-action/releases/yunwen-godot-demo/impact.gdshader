shader_type canvas_item;
render_mode unshaded;
uniform sampler2D screen : hint_screen_texture, repeat_disable, filter_linear;
uniform vec2 origin;
uniform float t=0.;
uniform float force=0.;
uniform float tear=0.;
uniform bool cool=false;
void fragment(){
	vec2 uv=SCREEN_UV;
	vec2 d=uv*vec2(1600.,900.)-origin;
	float r=length(d*vec2(1.,1.1));
	float m=force*(1.-smoothstep(.03,.42,t))*smoothstep(.15,.26,uv.y);
	float front=18.+470.*(1.-exp(-4.*t));
	float wave=(1.-smoothstep(0.,17.+37.*t,abs(front-r)))*m;
	vec2 axis=cool?vec2(.412,-.911):vec2(.746,-.666);
	float outwards=dot(d,axis);
	vec2 normal=vec2(-axis.y,axis.x);
	float side=dot(d,normal)+1.8*sin(.192*outwards)+6.*cos(.034*outwards)+1.4*sin(.39*outwards);
	float rip=m*tear*smoothstep(.004,.06,t)*(1.-smoothstep(45.,143.+3020.*t,abs(outwards)));
	float split=(1.-smoothstep(20.,162.,abs(side)))*rip;
	vec2 shift=(wave*5.4*d/max(r,1.)+normal*sign(side)*split*14.)/vec2(1600.,900.);
	vec3 rgb=texture(screen,uv+shift).rgb;
	vec3 tone=cool?vec3(.18,1.,.94):vec3(1.,.77,.25);
	if(m>.001){
		rgb.r=texture(screen,uv+shift*1.16).r;
		rgb.b=texture(screen,uv+shift*.85).b;
		rgb+=.042*wave*tone;
		float k=abs(side);
		float edge=(3.+4.5*cos(outwards*.0048)+1.55*sin(outwards*.091))*min(1.,rip);
		rgb=mix(rgb,vec3(.026,.019,.084)+.17*tone*pow(abs(sin(outwards*.247)),15.),min(1.,rip)*(1.-smoothstep(edge,edge+1.,k)));
		rgb+=rip*(1.-smoothstep(0.,14.,abs(k-edge)))*tone*.29;
		rgb+=rip*(1.-smoothstep(0.,2.4,abs(k-edge)))*tone*.95;
	}
	vec2 norm=uv*(1.-uv);
	float vignette=smoothstep(.0,.049,norm.x*norm.y);
	COLOR=vec4(rgb*(.95+.05*vignette),1.);
}
