$(document).ready(function(){
    work_img_content = [
        "https://placehold.co/1200X2000",
        "https://placehold.co/1200X2000/orange/white",
        "https://placehold.co/1200X2000/red/white",
        "https://placehold.co/1200X2000/skyblue/white",
        "https://placehold.co/1200X2000/darkgreen/white",
        "https://placehold.co/1200X2000/stealblue/white",
        "https://placehold.co/1200X2000/pink/white",
        "https://placehold.co/1200X2000/gold/white",
        "https://placehold.co/1200X2000/organge/white",
    ]
    $('.content .design .work-content').click(function(){
        let idx = $(this).index()
        // console.log(idx)
        $('.window').fadeIn();
        $('.window-content').slideDown();
        $('.window-content img').attr('src',work_img_content[idx])
        $('.window-content-close').fadeIn();
        $('html, body').css("overflow","hidden")
    })
    $('.window, .window-content-close').click(function(){        
        $('.window-content').stop().slideUp().scrollTop(0)
        $('.window').fadeOut();
        $('.window-content-close').fadeOut();
        $('html, body').css("overflow","visible")       
        
    })
})