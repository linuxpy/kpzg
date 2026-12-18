$(function () {
  try {
    if ($('.article-pagenation')) {
      if($('.article-pagenation').html().indexOf('_page_break_tag_')) {
        require(['articlePagenation'], function (e) {
          e.handler()
        })
      }
    }
  } catch (error) {

  }
})
