shader_type canvas_item;
render_mode unshaded;
float h(vec2 p) {
	vec3 t=fract(vec3(p.xyx)*vec3(.117,.121,.127));
	t+=dot(t,t.yxz+27.69);
	return fract((t.x+t.y)*t.z);
}
float grain(vec2 p){
	vec2 i=floor(p);
	vec2 d=fract(p);
	vec2 w=d*d*(3.-2.*d);
	return mix(mix(h(i),h(i+vec2(1.,0.)),w.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),w.x),w.y);
}
void fragment(){
	vec2 q=floor(UV*2.);
	vec2 p=fract(UV*2.);
	vec2 d=(p-.5)*vec2(1.,.85);
	vec2 pix=UV*vec2(3840.,2160.);
	vec2 cloud=pix/161.;
	cloud.y+=.11*cloud.x+.8*sin(.48*cloud.x);
	float n=grain(cloud)*.45+grain(cloud*2.7)*.3+grain(cloud*6.3)*.175+grain(cloud*19.)*.075;
	float fade=1.-smoothstep(.12,.57,length(d));
	float ink=max(0.,n-.36)*.52;
	vec3 deep=mix(vec3(.025,.039,.063),vec3(.021,.025,.052),q.y);
	vec3 tone=mix(mix(vec3(.096,.375,.366),vec3(.396,.253,.091),q.x),mix(vec3(.391,.088,.041),vec3(.116,.198,.391),q.x),q.y);
	vec3 col=deep+(ink*.78+fade*.63+pow(max(0.,sin(39.*(d.y+n*.11+sin(d.x*5.)*.07))),4.)*.012)*tone;
	col=mix(col,vec3(.019,.022,.029),.45*smoothstep(.33,.65,length(d)));
	col+=vec3(.032)*(h(floor(pix))-.5);
	COLOR=vec4(col,1.);
}
