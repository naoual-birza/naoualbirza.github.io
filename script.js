$(document).ready(function(){

    /* HERO ANIMATION */

    $(".hero-text").hide().fadeIn(2000);

    $(".hero-image").hide().slideDown(2000);



     /* SKILLS ANIMATION */

$(window).scroll(function(){

    let skillsTop = $("#skills").offset().top - 400;

    if($(window).scrollTop() > skillsTop){

        $(".progress-bar").each(function(){

            let width = $(this).attr("data-width");

            $(this).animate({
                width: width
            },1500);

        });

    }

});


    /* CONTACT VALIDATION */

    $("#contactForm").submit(function(e){

        let name = $("#name").val();

        let email = $("#email").val();

        let message = $("#message").val();

        if(name === "" || email === "" || message === ""){

            alert("Veuillez remplir tous les champs");

            e.preventDefault();

        }

    });



    /* DARK MODE */

    $("#darkModeBtn").click(function(){

        $("body").toggleClass("dark-mode");

        if($("body").hasClass("dark-mode")){
            $(this).text("☀️");
        }

        else{
            $(this).text("🌙");
        }

    });

});



particlesJS("particles-js", {
  particles: {
    number: {
      value: 80
    },
    size: {
      value: 3
    },
    move: {
      speed: 2
    },
    line_linked: {
      enable: true
    }
  }
});


