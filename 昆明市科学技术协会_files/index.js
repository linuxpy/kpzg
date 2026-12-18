$(function(){
    Date.prototype.format = function(formatStr){
        var str = formatStr;
        var Week = ['日','一','二','三','四','五','六'];

        str=str.replace(/yyyy|YYYY/,this.getFullYear());
        str=str.replace(/yy|YY/,(this.getYear() % 100)>9?(this.getYear() % 100).toString():'0' + (this.getYear() % 100));

        str=str.replace(/MM/,this.getMonth()>9?(this.getMonth()+1).toString():'0' + (this.getMonth()+1));
        str=str.replace(/M/g,(this.getMonth()+1));

        str=str.replace(/w|W/g,Week[this.getDay()]);

        str=str.replace(/dd|DD/,this.getDate()>9?this.getDate().toString():'0' + this.getDate());
        str=str.replace(/d|D/g,this.getDate());

        str=str.replace(/hh|HH/,this.getHours()>9?this.getHours().toString():'0' + this.getHours());
        str=str.replace(/h|H/g,this.getHours());
        str=str.replace(/mm/,this.getMinutes()>9?this.getMinutes().toString():'0' + this.getMinutes());
        str=str.replace(/m/g,this.getMinutes());

        str=str.replace(/ss|SS/,this.getSeconds()>9?this.getSeconds().toString():'0' + this.getSeconds());
        str=str.replace(/s|S/g,this.getSeconds());

        return str;
    };

    var showNowDateTime = function(){
        $('[data-role="time"]').text(new Date().format("YYYY年M月dd日 星期W"));
    };

    $($(".currentLocationInfo").find("a")[$(".currentLocationInfo").find("a").length-1]).addClass("nowCurrentLocation");

    $(".listNav").find("li").mouseover(function(){
        $(this).removeClass("noSelectedNav").addClass("selectedNav");
        $(this).find("a").css("color","#FFF");
    });

    $(".listNav").find("li").mouseout(function(){
        $(this).removeClass("selectedNav").addClass("noSelectedNav");
        $(this).find("a").css("color","#000");
    });

    $(".bookCaseNav").find("li").mouseover(function(){
        $(this).removeClass("noSelectedNav").addClass("selectedNav");
        $(this).find("a").css("color","#FFF");
    });

    $(".bookCaseNav").find("li").mouseout(function(){
        $(this).removeClass("selectedNav").addClass("noSelectedNav");
        $(this).find("a").css("color","#000");
    });

    $(".exploratoiumLeftNav").find("a").mouseover(function(){
        var forStr = $(this).attr("id");
        $(".exploratoiumCenter").find("[for=" + forStr + "]").show().siblings().hide();
    });

    $(".nav").find(".oneNav").mouseover(function(){
        $(this).css({"width":"125px", "height":"50px","background":"#FFF","color":"#BB9556"});
        $(this).parent().siblings().find(".oneNav").css({"width":"125px", "height":"50px","background":"none","color":"#FFF"});
        $(this).parent().siblings().find("ul").hide();
        $(this).next().show();
		
    });

    $(".indexTop").mouseover(function(){
        $(".nav").find("[data-roel='twoNav']").hide();
        $(".nav").find(".oneNav").css({"color":"#FFF","background":"none"});
    });

    $("[data-roel='twoNav']").find("a").mouseover(function(){
        $(this).css({"color":"#FFF","background":"#B38C3F"});
    });

    $("[data-roel='twoNav']").find("a").mouseout(function(){
        $(this).css({"color":"#000","background":"none"});
    });

    $(".venueDataImgs").find("a").mouseover(function(){
        var infoElement = $(this).attr("for");
        $(".venueDataRightInfo").find("[data-roel='" + infoElement + "']").show().siblings().hide();
    });

    $(".intelligenceLeftNav").find("a").mouseover(function(){
        var elementFor = $(this).attr("for");
        $(".intelligenceLeftData").find("[id=" + elementFor + "]").show().siblings().hide();
    });
	
	$(".listContent").mouseover(function(){
        $(".nav").find("[data-roel='twoNav']").hide();
        $(".nav").find(".oneNav").css({"color":"#FFF","background":"none"});
    });
	
	$(".contentData").mouseover(function(){
        $(".nav").find("[data-roel='twoNav']").hide();
        $(".nav").find(".oneNav").css({"color":"#FFF","background":"none"});
    });
	
	$(".listData").mouseover(function(){
        $(".nav").find("[data-roel='twoNav']").hide();
        $(".nav").find(".oneNav").css({"color":"#FFF","background":"none"});
    });
	
	$(".list").mouseover(function(){
        $(".nav").find("[data-roel='twoNav']").hide();
        $(".nav").find(".oneNav").css({"color":"#FFF","background":"none"});
    });
	
	$(".bookcaseList").mouseover(function(){
        $(".nav").find("[data-roel='twoNav']").hide();
        $(".nav").find(".oneNav").css({"color":"#FFF","background":"none"});
    });

    $($(".book_list_position").find("a")[$(".book_list_position").find("a").length - 1]).css({"font-size":"17px","font-weight":"bolder"});

	$(".show_sub").mouseover(function(){
        $(this).show();
        $(this).find("li").show();
        $(this).siblings().find("li").hide();
    });
	
	$('[data-roel="twoNav"]').find("li:not(.show_sub)").mouseover(function(){
		$(".show_sub").find("ul").hide();
		$(".show_sub").find("li").hide();
	});
	
	$(".linkData").find("select").change(function(){
		window.open($(this).val());
	});
	
	var dhFunction = function(){
        var widthNum = $(".indexRowOneRightImgs").find("ul").css("margin-left");
        widthNum = parseInt(widthNum.substring(0, widthNum.lastIndexOf("px")));
        if(widthNum === -4 * 670){
          $(".indexRowOneRightImgs").find("ul").animate({"margin-left":"0px"}, 1500, function(){
            $(".indexRowOneRightImgs").find("ul").css("margin-left", "0px");
          });
        }else{
          widthNum -= 670;
          $(".indexRowOneRightImgs").find("ul").animate({"margin-left":widthNum + "px"}, 1500, function(){
            $(".indexRowOneRightImgs").find("ul").css("margin-left", widthNum + "px");
          });
        }
      };
      
      var dh = setInterval(dhFunction, 3000);
	  
	  $(".indexRowOneRightImgsBtn1").mouseover(function(){
        clearInterval(dh);
      });
      
      $(".indexRowOneRightImgsBtn2").mouseover(function(){
        clearInterval(dh);
      });
      
      $(".indexRowOneRightImgsBtn1").mouseout(function(){
        dh = setInterval(dhFunction, 3000);
      });
      
      $(".indexRowOneRightImgsBtn2").mouseout(function(){
        dh = setInterval(dhFunction, 3000);
      });
	
    showNowDateTime();
});
