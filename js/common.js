$(document).ready(function(){
    $('.m-btn').click(function(){
        $('.m-btn').toggleClass('on');
        $('.m-nav').toggleClass('on');
        $('.window').fadeToggle();
    })
    $(window).resize(function(){
        let windowWidth = $(window).outerWidth();
        // console.log(windowWidth)
        if(windowWidth > 640) {
            $('.m-btn').removeClass('on')
            $('.m-nav').removeClass('on');
            $('.window').fadeOut();
        }
    })
    // DarkMode
    // localStorage
    // :웹브라우저의 저장소 기능중 하나
    //  사용자가 브라우저를 종료해도 데이터가 사라지지 않는 영구적인 저장소
    //  사용자 설정 저장(테마, 언어,...)
    $("html *").attr("data-dark","false")    
    let dark_mode = localStorage.getItem("dark_mode")
    console.log(dark_mode)
    // 로컬스토리지의 값을 읽어와서 현재 라이트모드/다크모드인지 상태를 확인!!!
    if(!dark_mode) {//라이트모드인 경우
        $("html *").attr("data-dark","false")
        $(".header .etc ul li i").eq(0).removeClass("fa-moon").addClass("fa-sun")
        $(".dark-btn i").removeClass("fa-moon").addClass("fa-sun")
        $(".contact-content .sns ul li").eq(4).find("img").attr("src","images/talk.png")
    }else {//다크모드인 경우
        $("html *").attr("data-dark","true")
        $(".header .etc ul li i").eq(0).removeClass("fa-sun").addClass("fa-moon")
        $(".dark-btn i").removeClass("fa-sun").addClass("fa-moon")
        $(".contact-content .sns ul li").eq(4).find("img").attr("src","images/talk-dark.png")
    }
    // 헤더의 다크모드전환버튼 클릭 이벤트 핸들러
    $(".header .etc ul li").eq(0).click(function(){
        if($("html *").attr("data-dark") == "true") {
            // 다크모드 활성화상태 => 라이트모드 전환
            $("html *").attr("data-dark","false")
            localStorage.removeItem("dark_mode") 
            $(".contact-content .sns ul li").eq(4).find("img").attr("src","images/talk.png")                       
        }else {
            // 라이트모드 활성화상태 => 다크모드 전환
            $("html *").attr("data-dark","true")
            localStorage.setItem("dark_mode","fa-moon")
            $(".contact-content .sns ul li").eq(4).find("img").attr("src","images/talk-dark.png")
        }
        $(this).find("i").toggleClass("fa-moon fa-sun")
        $('.dark-btn i').toggleClass("fa-moon fa-sun")
    })
    // 모바일 다크모드전환버튼의 클릭 이벤트 핸들러
    $('.dark-btn').click(function(){
        if($("html *").attr("data-dark") == "true") {
            // 다크모드 활성화상태 => 라이트모드 전환
            $("html * ").attr("data-dark","false")
            localStorage.removeItem("dark_mode") 
            $(".contact-content .sns ul li").eq(4).find("img").attr("src","images/talk.png")
        }else {
            // 라이트모드 활성화상태 => 다크모드 전환
            $("html *").attr("data-dark","true")
            localStorage.setItem("dark_mode","fa-moon")
            $(".contact-content .sns ul li").eq(4).find("img").attr("src","images/talk-dark.png")
        }
        $(this).find("i").toggleClass("fa-moon fa-sun")
        $(".header .etc ul li i").eq(0).toggleClass("fa-moon fa-sun")
    })

})