$(document).ready(function(){
    // 1. new URL(document.location):
    // document.location은 현재 웹페이지의 전체 URL을 나타냅니다.
    // new URL(document.location)은 이 URL을 사용하여 URL객체를 생성합니다. 
    // 예를 들어, 현재 URL이 https://example.com/page?Lang=en&theme=dark일때 URL객체는 다음과 같은 정보를 갖게 됩니다.
    // href: https://example.com/page?Lang=en&theme=dark
    // protocol: https:
    // hostname: example.com
    // pathname: /page
    // search: ?Lang=en&theme=dark

    // 2. .searchParams:
    // URL객체의 searchParams 속성은 URLSearchAParams 객체를 반환합니다.
    // URLSearchParams는 URL의 쿼리 문자열을 다루기 위한 메서드를 제공합니다.
    const url = new URL(document.location).searchParams;
    console.log(url)
    const lang = url.get("Lang")
    console.log(lang)

    const kr_nav = ["홈","프로필","웹퍼블리싱","디자인","컨택트"]
    const en_nav = ["Home","Profile","Web Publishing","Design","Contact"]
    const typed = new Array("성장하는 웹디자이너 &amp; 웹퍼블리셔 <em>홍길동</em>입니다. <br> 다음 페이지를 보실려면 아래 버튼을 클릭해 주세요.","Growing Web Designer &amp; This is web puglisher <em>Hong Gil-Dong</em><br>Click the button below to view the next page.")
    const main_btn = new Array("프로필","Profile")
    let nav_link = [];

    for(let i=0; i<$(".header nav ul li").length;i++){
        nav_link.push($(".header nav ul li").eq(i).find("a").attr("href"))
    }
    console.log(nav_link)
    if(lang == undefined || lang == "kr" ) { //한꾹말
        // alert("한꾹말")
        $(".header .etc ul li ul li").eq(0).addClass("on")
        $("#typedStr p").html(typed[0])
        $(".type a").text(main_btn[0])
        $(".header .logo a").attr("href",nav_link[0]+"?Lang=kr")
        kr_nav.map(function(item,index){
            $('.header nav ul li').eq(index).find("a").text(item).attr("href",nav_link[index]+"?Lang=kr")
            

        })
        
    }else { // 미꾹말
        // alert("미꾹말")
        $(".header .etc ul li ul li").eq(1).addClass("on")
        $("#typedStr p").html(typed[1])
        $(".type a").text(main_btn[1])
        $(".header .logo a").attr("href",nav_link[0]+"?Lang=en")
        // map()과 each() 공통점과 차이점 - 반복됨(공통) / 새로운배열을 만듦(차이)
        en_nav.map(function(item,index){
            $('.header nav ul li').eq(index).find("a").text(item).attr("href",nav_link[index]+"?Lang=en")
        })
        
    }

})