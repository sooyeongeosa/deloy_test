$(document).ready(function(){
    function progressbar(id,percent){
        let bar = new ProgressBar.Line(id,{
            strokeWidth: 4,
            easing: 'easeInOut',
            duration: 1400,
            color: '#ffa31b',
            trailColor: '#eee',
            trailWidth: 4,
            // svgStyle: {width: '100%', height: '100%'},
            text: {
                style: {
                    color: '#999',
                    position: 'absolute',
                    right: '0',
                    top: '0'
                }
            },    
            step: (state, percent) => {
                percent.setText(Math.round(percent.value()*100) + " %")
            }
        })
        bar.animate(percent)
    }
    
    progressbar(html, 0.95)
    progressbar(css, 0.9)
    progressbar(js, 0.85)
    progressbar(ps, 0.87)
    progressbar(ai, 0.95)
    progressbar(of, 0.8)
})