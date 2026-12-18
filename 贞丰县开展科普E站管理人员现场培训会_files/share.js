var govshare = govshare || { version: "1.0" };
/*
<div class="share-icon"></div>
<div class="share-box" id="share-box">
    <a class="share-btn gwds_weixin" data-w="gwds_weixin" title="微信">&nbsp;</a>
    <a class="share-btn gwds_tsina" data-w="gwds_tsina" title="新浪微博">&nbsp;</a>
    <span class="gwds_more">&nbsp;</span>
</div>
*/
function addCssByLink(url){ 
    var doc=document; 
    var link=doc.createElement("link"); 
    link.setAttribute("rel", "stylesheet"); 
    link.setAttribute("type", "text/css"); 
    link.setAttribute("href", url); 
   
    var heads = doc.getElementsByTagName("head"); 
    if(heads.length) 
        heads[0].appendChild(link); 
    else 
        doc.documentElement.appendChild(link); 
}

addCssByLink('/trsigi/sharepage/css/shareStyle.css');

(function() {
  var share = $('#share');
  share.html('<div class="share-icon"></div><div class="share-box" id="share-box"><a class="share-btn gwds_weixin" data-w="gwds_weixin" title="微信">&nbsp;</a><a class="share-btn gwds_tsina" data-w="gwds_tsina" title="新浪微博">&nbsp;</a></div>');
  // var shareBox = $('#share-box', share);
  var share_more = $('.gwds_more', share);
  var sharePopup = $('#share-popup');
  var close = $('b', sharePopup);
  var title = encodeURIComponent(document.title);
  var url = encodeURIComponent(window.location.href); //正式分享地址代码
  // var url = encodeURIComponent('http://www.gov.cn/xinwen/2020-03/08/content_5488550.htm');  //测试分享地址
  var shareA = $('.share-btn');
  var list = {
    'gwds_weixin': '/trsigi/sharepage/index.html?url=' + url, //改成二维码页面最终地址
    'gwds_tsina': 'http://service.weibo.com/share/share.php?url=' + url + "&title=" + title,
    'gwds_qzone': 'https://sns.qzone.qq.com/cgi-bin/qzshare/cgi_qzshare_onekey?url=' + url + "&title=" + title,
    'gwds_douban': 'https://www.douban.com/share/service?appkey=3&sharesource=weibo&title=' + title + '&url=' + url
  }
  var UnityFunction = {
    init: function(){
      this.more();
      this.bindShare();
    },
    more: function(){
      var _this = this;
      share_more.on('mouseenter', function(){
        sharePopup.show();
        _this.setPosition();
      }).on('mouseleave', function(){
        outTimer = setTimeout(function () {
          sharePopup.hide();
        }, 200);
      });
      sharePopup.on('mouseenter', function(){
        clearTimeout(outTimer)
        sharePopup.show();
      }).on('mouseleave', function(){
        sharePopup.hide();
      });
      close.on('click', function(){
        sharePopup.hide();
      })
    },
    setPosition: function(){
      var position = share.offset();
      var winWidth = $(window).width();
      var winHeight = $(window).height();

      var left = winWidth - position.left < 350 ? 'left' : 'right';
      var top = winHeight - position.top < 150 ? 'top' : 'bottom';
      sharePopup.css({left:(position.left+141)+'px',top:(position.top+28)+'px'})
      sharePopup.removeClass().addClass(left + ' share-popup ' + top);
      
    },
    bindShare:function(){
      shareA.on('click', function(){
        var key = $(this).data('w');
          window.open(list[key]);
        return false
      })
    }

  }
  UnityFunction.init()
})();