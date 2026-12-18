$(function () {
  if ($('.edui-upload-video')) {
    require(['video', 'ckplayer'], function(e) {
      e.handler()
    })
  }
})