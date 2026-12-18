// JavaScript Document
var $ = jQuery;	
var window_Width = $(window).width();
var window_Height = $(window).height();
$(window).resize(function(){
	window_Width = $(window).width();
	window_Height = $(window).height();
	$(".warp").css("min-height",window_Height+"px");
});

$(function(){
//判断浏览器是否支持placeholder属性     
	supportPlaceholder='placeholder'in document.createElement('input');
	placeholder=function(input){
		var text = input.attr('placeholder'),defaultValue = input.defaultValue;
		if(!defaultValue){
			input.val(text);
		}
		input.blur(function(){
			if(input.val() == ""){
				$(this).val(text);
			}
		});
	};
	//当浏览器不支持placeholder属性时，调用placeholder函数           
	if(!supportPlaceholder){
		$('input').each(function(){
			text = $(this).attr("placeholder");
			if($(this).attr("type") == "text"){
				placeholder($(this));
			}
		});
	}

//外链跳转提示
	for (var i = 0; i < document.links.length; i++) {
		var url = document.links[i].href.toLowerCase();
		if (url.indexOf("http://localhost") == -1 && url.indexOf("www.gast.org.cn") == -1&& url.indexOf("javascript:") == -1 && url.indexOf("#") == -1 && url != "#" && !document.links[i].onclick) {
			document.links[i].onclick = function () {
				return confirm("您访问的链接即将离开“贵州省科学技术协会”，是否继续？")
			};
		}
	}

//导航定位
	var titleId = document.getElementById("ParentChid").value;//获取当前栏目的顶层父级栏目id
	var navId = [12138,44366,44375,44596,44600,44621,44686,44698,44704,44720];//各导航栏目id
	titleId ==44735 ? titleId=12138:"";
	$("#NavUl li").each(function(index){
		if(titleId==navId[index]){
			$("#NavUl li").removeClass("on");
			$("#NavUl li").eq(index).addClass("on");
		}
	});

});/*functionEnd*/

//微信
function alertwx(){
	var imgs = '/material/zwwx/zwwx.jpg';
	if(imgs!=""){
		layer.open({
			type: 1,
			area: ['320px', '323px'],
			title: false, //不显示标题
			shadeClose: true,
			content: '<img src='+imgs+' width="320px" />'
		});
	}else{
		layer.msg('暂无微信！');
	}
}

function GetBackTop(){
	$('body,html').animate({scrollTop: 0},1000);
}
//网站纠错
function iframe_Alert(title,tURL){
	var hwin = $(window).height();
	var TisH = 620;
	if(hwin<TisH){TisH = hwin;}
	layer.open({
	  type: 2,
	  title: title,
	  shadeClose: true,
	  shade: false,
	  maxmin: true, //开启最大化最小化按
	  area: ['800px', TisH+'px'],
	  content: tURL //iframe的url
	});
}

/*
*id="keyword" onkeydown="entersearch()"
*searchval();
*/
//回车键响应方法
function entersearch(){
	var event = window.event || arguments.callee.caller.arguments[0];
	if (event.keyCode == 13){
		var str = document.getElementById("keyword").value;
		checks(str);//搜索框点击提交的方法
	}
}
//检索跳转
function searchval() {
	var str = document.getElementById("keyword").value;
	checks(str);
};
function checks(t) {
	t = t.replace(/(^\s+)|(\s+$)/g, "");
	if (t == "" || t == "请输入关键字搜索") {
		layer.msg('请输入有效内容!');
		//alert('请输入有效内容');
		return false;
	}
	szMsg = "[#_%&'/",
			";:=!^]";
	alertStr = "";
	for (i = 1; i < szMsg.length + 1; i++) {
		if (t.indexOf(szMsg.substring(i - 1, i)) > -1) {
			alertStr = "请勿包含非法字符如[#_%&'/",
					";:=!^]";
			layer.msg(alertStr);
			//alert(alertStr);
			// break;
			return false;
		}
	}
	var key = document.getElementById("keyword").value;
	window.location.href = "/so/search.shtml?tenantId=338&tenantIds=&configTenantId=&dataTypeId=3605&sign=3df2c8ef-7179-430c-975d-5eba01a2cf9d&searchWord=" + key;	
	//window.open("/search.html?keyword=" + key);
	return true;
}

//GetQueryString方法
function GetQueryString(name) {
    var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)","i");
    var r = window.location.search.substr(1).match(reg);
    if (r!=null) return (r[2]); return null;
}
//<a href="javascript:void(0);" onclick="SetHome(this,window.location)">设为首页</a>
//<a href="javascript:void(0);" onclick="AddFavorite(window.location,document.title)">加入收藏</a>
//收藏
function AddFavorite(sURL, sTitle) {
    try {
        window.external.addFavorite(sURL, sTitle)
    } catch (e) {
        try {
            window.sidebar.addPanel(sTitle, sURL, "")
        } catch (e) {
			layer.alert('加入收藏失败，请使用Ctrl+D进行添加!', {title:'提示'});
            //alert("加入收藏失败，请使用Ctrl+D进行添加")
        }
    }
}
// 设置为主页
function SetHome(obj, vrl) {
    try {
        obj.style.behavior = 'url(#default#homepage)';
        obj.setHomePage(vrl);
    }
    catch (e) {
        if (window.netscape) {
            try {
                netscape.security.PrivilegeManager.enablePrivilege("UniversalXPConnect");
            }
            catch (e) {
				layer.alert("此操作被浏览器拒绝！\n请在浏览器地址栏输入“about:config”并回车\n然后将 [signed.applets.codebase_principal_support]的值设置为'true',双击即可。", {title:'提示'});
            }
            var prefs = Components.classes['@mozilla.org/preferences-service;1'].getService(Components.interfaces.nsIPrefBranch);
            prefs.setCharPref('browser.startup.homepage', vrl);
        } else {
			layer.alert("您的浏览器不支持，请按照下面步骤操作：<br/>1.打开浏览器设置。<br/>2.点击设置网页。<br/>3.输入：" + vrl + "点击确定。", {title:'提示'});
        }
    }
}


function GetNowData(){
	var today = new Date();
	var year = today.getFullYear();
	var month = (today.getMonth()+1);
	var date = today.getDate();
	var day = today.getDay();
	var hour = today.getHours();
	var minutes = today.getMinutes();
	var seconds = today.getSeconds();
	var dayArray= ["日","一","二","三","四","五","六"];
	var result ="";
	/*年*/
	result+=year+"/";
	/*月*/
	result+=month+"/";
	/*日*/
	result+=date+" 天气预报";
	document.getElementById("GetNowData").innerHTML=result;
}

//外链跳转提示自定义方法
function isConfirm(tit,url){
	layer.confirm('您访问的链接即将离开“'+tit+'”，是否继续？', {
	  btn: ['确定','取消'] //按钮
	  ,title: "友情提示"
	}, function(){
	  window.open(url);
	  layer.msg('成功进入！', {time: 1});
	}, function(){
	  layer.msg('取消跳转！', {time: 1});
	});
}