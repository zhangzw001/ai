shader_type canvas_item;
render_mode unshaded;
uniform vec2 cell;
uniform float appear=0.;
uniform float disperse=0.;
uniform float pulse=0.;
uniform float age=0.;
uniform vec3 gleam=vec3(1.);
uniform bool study=false;
float hash(vec2 p){
	vec3 z=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
	z+=dot(z,z.yzx+33.33);
	return fract((z.x+z.y)*z.z);
}
float wash(vec2 p){
	vec2 i=floor(p);
	vec2 f=fract(p);
	f=f*f*(3.-2.*f);
	return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
}
void fragment(){
	vec2 p=UV;
	bool crane=cell.x>.9 && cell.y>.9;
	bool fire=cell.x<.1 && cell.y>.9;
	bool dragon=cell.x<.1 && cell.y<.1;
	bool tiger=cell.x>.9 && cell.y<.1;
	vec2 flow=p*vec2(5.,11.)+vec2(age*1.8,.07*sin(18.*p.x));
	float n=wash(flow)*.51+.27*wash(flow*3.1)+.145*wash(flow*9.3)+.075*wash(flow*21.);
	float t=.61*p.x+.39*n;
	float show=smoothstep(.89-appear,1.-appear,t);
	float fade=smoothstep(-.19+disperse,-.03+disperse,t);
	float glint=pow(max(0.,1.-abs(t+appear-.88)*7.),2.)+pow(max(0.,1.-abs(t-disperse+.07)*8.),2.);
	vec4 tex=texture(TEXTURE,UV);
	vec3 c=tex.rgb;
	float l=dot(c,vec3(.22,.64,.14));
	float edge=0.;
	vec2 r=TEXTURE_PIXEL_SIZE*max(1.5,1.3*length(fwidth(p)/TEXTURE_PIXEL_SIZE));
	float up=texture(TEXTURE,UV-r*vec2(.37,1.)).a;
	float right=texture(TEXTURE,UV+r*vec2(1.,-.6)).a;
	float down=texture(TEXTURE,UV+r*vec2(-.65,1.)).a;
	float left=texture(TEXTURE,UV+r*vec2(-1.,-.3)).a;
	edge=max(0.,tex.a-min(min(up,right),min(left,down)));
	vec3 rim=gleam;
	vec2 center=vec2(.81,.32);
	float hue=.12;
	float spirit=1.;
	if(dragon){
		c=pow(max(c,vec3(0.)),vec3(.9,.83,.86))*vec3(.91,1.12,1.13);
		c+=vec3(.0,.065,.061)*(.21+n)*(1.-l);
		hue=.26;
	}
	if(tiger){
		center=vec2(.79,.29);
		c=mix(vec3(l)*vec3(.93,.962,1.022),c,1.04);
		rim=vec3(1.,.643,.172);
	}
	if(fire){
		center=vec2(.91,.54);
		c=pow(max(c,vec3(0.)),vec3(.79,.94,.97))*vec3(1.22,.98,.93);
		rim=vec3(1.,.431,.071);
		hue=.23;
	}
	if(crane){
		center=vec2(.887,.54);
		vec3 blue=mix(vec3(.057,.085,.26),vec3(.839,.943,1.235),l);
		c=mix(c,blue,.55*(1.-smoothstep(.5,.9,l)));
		c*=vec3(1.03,1.1,1.22);
		rim=vec3(.54,.681,1.);
	}
	float mantle=(1.-smoothstep(.02,.46,p.x+.046*(n-.5)));
	float n2=wash(p*vec2(16.,62.)+vec2(age,0.));
	if(!study){
		float tail=mantle*(.86+.42*(n-.5));
		spirit=clamp(1.-tail-.1*(1.-smoothstep(.2,.7,n)),0.,1.);
		if(tiger){spirit*=.33+.67*smoothstep(.46,.86,p.x+p.y*-.12+.26*n);}
		c+=rim*.13*mantle;
	}
	float sheen=.26+pow(max(0.,sin(n*7.+age*11.+p.x*10.)),3.)*.53;
	float line=pow(max(.0,1.-abs(n2-.53)*6.),4.);
	float ridge=smoothstep(.22,.82,l)*max(0.,.87-l)*4.;
	float shade=1.-.73*smoothstep(.01,.29,distance(center,p));
	c+=rim*((glint*.76+edge*(.31+sheen*.52))+(.09+.34*line)*mantle*n+ridge*hue*sheen*shade);
	c+=rim*pulse*(.021+max(n-.49,0.)*.118);
	float gate=smoothstep(.0,.016,p.x)*smoothstep(.0,.015,1.-p.x);
	COLOR=vec4(c,tex.a*show*fade*COLOR.a*spirit*gate);
}
