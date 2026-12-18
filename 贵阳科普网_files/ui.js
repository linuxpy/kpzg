var $this = $("script").last();
var appUrl = $this.attr("data-appurl");
if(!appUrl){
	var lastUrl = $this.attr("src");
	appUrl = lastUrl.replace("front/ui/boshan/ui.js", "");
	if(appUrl.indexOf("?") > 0){
		appUrl = appUrl.substring(0, appUrl.indexOf("?"));
	}
}
function getQueryString(name, url) {
	if(url == undefined){
		url = window.location.search.substr(1);
	}else if(url.indexOf("?") != -1){
		url = url.substr(url.indexOf("?") + 1)
	}else{
		url = "";
	}
	var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i"); 
	var r = url.match(reg); 
	if (r != null){
		return unescape(r[2]);
	}
	return ""; 
}