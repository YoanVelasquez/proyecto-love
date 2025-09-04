$(document).ready(function(){
  $('.title').click(function(){
    $('.container').addClass('open');

    // Textos a animar
    let h1Text = "TE QUIERO DEMASIADO SEÑORITA MARIEL";
    let h2Text = "eres muy importante para mi, se que no me crees lo que siento por ti pero de verdad te adoro con toda mi alma y no quiero perderte jámas";
    let h3Text = "De tú programador enamorado ♡";

    let h1 = $('.endtext h1');
    let h2 = $('.endtext h2');
    let h3 = $('.endtext h3');

    h1.text("");
    h2.text("");
    h3.text("");

    // Función para animar cada texto
    function typeLetter(element, text, delay, callback) {
      let i = 0;
      function typing() {
        if (i < text.length) {
          element.append(text[i]);
          i++;
          setTimeout(typing, delay);
        } else if (callback) {
          callback();
        }
      }
      typing();
    }

    // Animar h1, luego h2, luego h3
    typeLetter(h1, h1Text, 120, function(){
      typeLetter(h2, h2Text, 120, function(){
        typeLetter(h3, h3Text, 120);
      });
    });
  });

  $('.close').click(function(){
    $('.container').removeClass('open');
    $('.endtext h1').html("TE QUIERO DEMASIADO SEÑORITA MARIEL");
    $('.endtext h2').html("eres muy importante para mi, se que no me crees lo que siento por ti pero de verdad te adoro con toda mi alma y no quiero perderte jámas");
    $('.endtext h3').html("De tú programador enamorado ♡");
  });
});