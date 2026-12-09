// Menu
$(".boton_hamburguesa").click(function () {
    $(".barra_nav").slideToggle(300);
});

//modal de video
var fondomodal = document.getElementById("modal");
var botonesAbrir = document.querySelectorAll(".abrirmodal");
var cerrar = document.getElementById("cerrarmodal");

botonesAbrir.forEach(function (abrir) {
    abrir.onclick = function (e) {
        e.preventDefault();
        fondomodal.style.display = "block";
    };
});

cerrar.onclick = function () {
    fondomodal.style.display = "none";
};

// slide fotos
$(function () {
    $("#slider4").responsiveSlides({
        auto: false,
        pager: false,
        nav: true,
        speed: 500,
        namespace: "callbacks",
        before: function () {
            $('.events').append("<li>before event fired.</li>");
        },
        after: function () {
            $('.events').append("<li>after event fired.</li>");
        }
    });
});

// CAROUSEL
function autoplayCarousel() {
  const carouselEl = document.getElementById("carousel");
  const slideContainerEl = carouselEl.querySelector("#slide-container");
  const slideEl = carouselEl.querySelector(".slide");
  let slideWidth = slideEl.offsetWidth;
  // Add click handlers
  document
    .querySelector("#back-button")
    .addEventListener("click", () => navigate("backward"));
  document
    .querySelector("#forward-button")
    .addEventListener("click", () => navigate("forward"));
  document.querySelectorAll(".slide-indicator").forEach((dot, index) => {
    dot.addEventListener("click", () => navigate(index));
    dot.addEventListener("mouseenter", () => clearInterval(autoplay));
  });
  // Add keyboard handlers
  document.addEventListener("keydown", (e) => {
    if (e.code === "ArrowLeft") {
      clearInterval(autoplay);
      navigate("backward");
    } else if (e.code === "ArrowRight") {
      clearInterval(autoplay);
      navigate("forward");
    }
  });
  // Add resize handler
  window.addEventListener("resize", () => {
    slideWidth = slideEl.offsetWidth;
  });
  // Autoplay
  const autoplay = setInterval(() => navigate("forward"), 20000);
  slideContainerEl.addEventListener("mouseenter", () =>
    clearInterval(autoplay)
  );
  // Slide transition
  const getNewScrollPosition = (arg) => {
    const gap = 10;
    const maxScrollLeft = slideContainerEl.scrollWidth - slideWidth;
    if (arg === "forward") {
      const x = slideContainerEl.scrollLeft + slideWidth + gap;
      return x <= maxScrollLeft ? x : 0;
    } else if (arg === "backward") {
      const x = slideContainerEl.scrollLeft - slideWidth - gap;
      return x >= 0 ? x : maxScrollLeft;
    } else if (typeof arg === "number") {
      const x = arg * (slideWidth + gap);
      return x;
    }
  };
  const navigate = (arg) => {
    slideContainerEl.scrollLeft = getNewScrollPosition(arg);
  };
  // Slide indicators
  const slideObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const slideIndex = entry.target.dataset.slideindex;
          carouselEl
            .querySelector(".slide-indicator.active")
            .classList.remove("active");
          carouselEl
            .querySelectorAll(".slide-indicator")
            [slideIndex].classList.add("active");
        }
      });
    },
    { root: slideContainerEl, threshold: 0.1 }
  );
  document.querySelectorAll(".slide").forEach((slide) => {
    slideObserver.observe(slide);
  });
}
autoplayCarousel();

// ====FLECHA SUBIR===

$("#btn_subir").click(function (e) {
    e.preventDefault();
    $("html, body").animate({
        scrollTop: 0
    }, 400);
});

// animaciones wow

new WOW({
    animateClass: 'animate__animated',
    offset: 150,
    mobile: true
}).init();

// galeria de fotos
Fancybox.bind('[data-fancybox="gallery"]', {});

//Acordeon
        $(".acordeon_titulo").click(function(){
            var t =$(this);
            var tp = t.next();
            tp.slideToggle();
        });

// Validación sencilla del formulario (muestra el mensaje directo en pantalla)
document.getElementById("form-contacto").addEventListener("submit", function (e) {
    e.preventDefault();

    var nombre = document.getElementById("nombre").value.trim();
    var telefono = document.getElementById("telefono").value.trim();
    var estado = document.getElementById("estado-form");

    if (nombre == "") {
        estado.textContent = "El campo Nombre está vacío.";
        estado.className = "estado-form error";
        return;
    }

    if (telefono == "") {
        estado.textContent = "El campo Teléfono está vacío.";
        estado.className = "estado-form error";
        return;
    }

    estado.textContent = "¡Formulario enviado con éxito!";
    estado.className = "estado-form exito";
    this.reset();
});