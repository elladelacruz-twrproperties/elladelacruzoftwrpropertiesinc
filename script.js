const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

/* ================= MOBILE MENU ================= */

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

/* ================= PROPERTY MODAL ================= */

function openModal() {
  document.getElementById("propertyModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("propertyModal").style.display = "none";
}

/* ================= FREYA GALLERY ================= */

function openFreyaGallery() {
  document.getElementById("freyaGallery").style.display = "flex";
}

function closeFreyaGallery() {
  document.getElementById("freyaGallery").style.display = "none";
}

/* ================= LOUISA GALLERY ================= */

function openLouisaGallery() {
  document.getElementById("louisaGallery").style.display = "flex";
}

function closeLouisaGallery() {
  document.getElementById("louisaGallery").style.display = "none";
}

/* ================= EVARA ================= */

function openEvaraModal(){

    document.getElementById("evaraModal").style.display="flex";

}

function closeEvaraModal(){

    document.getElementById("evaraModal").style.display="none";

}

/* ================= EVARA UNIT A ================= */

function openEvaraGallery(){

    document.getElementById("evaraGallery").style.display="flex";

}

function closeEvaraGallery(){

    document.getElementById("evaraGallery").style.display="none";

}

/* ================= OVIALAND ANARA ================= */

function openAnaraModal(){
  document.getElementById("anaraModal").style.display = "flex";
}

function closeAnaraModal(){
  document.getElementById("anaraModal").style.display = "none";
}

function openAnaraGallery(){
  document.getElementById("anaraGallery").style.display = "flex";
}

function closeAnaraGallery(){
  document.getElementById("anaraGallery").style.display = "none";
}

/* ================= OVIALAND SERIYA ================= */

function openSeriyaModal(){
  document.getElementById("seriyaModal").style.display = "flex";
}

function closeSeriyaModal(){
  document.getElementById("seriyaModal").style.display = "none";
}

function openSeriyaGallery(){
  document.getElementById("seriyaGallery").style.display = "flex";
}

function closeSeriyaGallery(){
  document.getElementById("seriyaGallery").style.display = "none";
}


window.onclick = function (e) {

    const modals = [
        "asianModal",
        "freyaGallery",
        "louisaGallery",
        "sashaGallery",
        "evaraModal",
        "evaraGallery",
        "anaraModal",
        "anaraGallery",
        "seriyaModal",
        "seriyaGallery",
        "amaiaLocationModal",
        "staMariaModal",
        "stamariaGallery",
        "sanFernandoModal",
        "sanFernandoGallery",
        "gardenModal",
        "gardenDressedGallery",
        "gardenBareGallery",
        "videoModal",
        "maliaGallery",
        "nayanaGallery",
        "thaliaGallery"
        
    ];


    modals.forEach(id => {

        const modal = document.getElementById(id);

        if (e.target === modal) {

            switch (id) {

                  case "asianModal":
                      closeAsianModal();
                      break;
                case "freyaGallery":
                    closeFreyaGallery();
                    break;

                case "louisaGallery":
                    closeLouisaGallery();
                    break;

                case "sashaGallery":
                    closeSashaGallery();
                    break;

                case "evaraModal":
                    closeEvaraModal();
                    break;

                case "evaraGallery":
                    closeEvaraGallery();
                    break;

                case "anaraModal":
                    closeAnaraModal();
                    break;

                case "anaraGallery":
                    closeAnaraGallery();
                    break;

                case "seriyaModal":
                    closeSeriyaModal();
                    break;

                case "seriyaGallery":
                    closeSeriyaGallery();
                    break;

                case "amaiaLocationModal":
                    closeAmaiaLocationModal();
                    break;

                case "staMariaModal":
                    closeStaMariaUnits();
                    break;

                case "sanFernandoModal":
                    closeSanFernandoUnits();
                    break;

                case "videoModal":
                    closeVideoModal();
                    break;

                case "staMariaGallery":
                    closeStaMariaGallery();
                    break;

                case "sanFernandoGallery":
                    closeSanFernandoGallery();
                    break;
                case "gardenModal":
                    closeGardenModal();
                    break;

                case "gardenDressedGallery":
                    closeGardenDressedGallery();
                    break;

                case "gardenBareGallery":
                    closeGardenBareGallery();
                    break;

                case "maliaGallery":
                    closeMaliaGallery();
                    break;

                case "nayanaGallery":
                    closeNayanaGallery();
                    break;

                case "thaliaGallery":
                    closeThaliaGallery();
                    break;

            }

        }

    });

}

/* ================= SASHA GALLERY ================= */

function openSashaGallery() {
  document.getElementById("sashaGallery").style.display = "flex";
}

function closeSashaGallery() {
  document.getElementById("sashaGallery").style.display = "none";
}

/* ================= AMAIA LOCATION ================= */

function openAmaiaLocationModal(){
  document.getElementById("amaiaLocationModal").style.display = "flex";
}

function closeAmaiaLocationModal(){
  document.getElementById("amaiaLocationModal").style.display = "none";
}

/* ================= STA MARIA ================= */

function openStaMariaUnits(){
  document.getElementById("staMariaModal").style.display = "flex";
}

function closeStaMariaUnits(){
  document.getElementById("staMariaModal").style.display = "none";
}

/* ================= SAN FERNANDO ================= */

function openSanFernandoUnits(){
  document.getElementById("sanFernandoModal").style.display = "flex";
}

function closeSanFernandoUnits(){
  document.getElementById("sanFernandoModal").style.display = "none";
}




/* ================= ASIAN LAND ================= */

function openAsianModal() {
    document.getElementById("asianModal").style.display = "flex";
}

function closeAsianModal() {
    document.getElementById("asianModal").style.display = "none";
}

/* ================= EVARA ================= */

function openEvaraModal() {
    document.getElementById("evaraModal").style.display = "flex";
}

function closeEvaraModal() {
    document.getElementById("evaraModal").style.display = "none";
}

function openEvaraGallery() {
    document.getElementById("evaraGallery").style.display = "flex";
}

function closeEvaraGallery() {
    document.getElementById("evaraGallery").style.display = "none";
}


/* ================= CASA BUENA ================= */

function openCasaBuenaModal() {
    const modal = document.getElementById("casaBuenaModal");

    if (modal) {
        modal.style.display = "flex";
    } else {
        console.error("Hindi makita ang casaBuenaModal sa HTML.");
    }
}

function closeCasaBuenaModal() {
    const modal = document.getElementById("casaBuenaModal");

    if (modal) {
        modal.style.display = "none";
    }
}


/* ================= STA. MARIA GALLERY ================= */

function openStaMariaGallery(){

    document.getElementById("staMariaGallery").style.display = "flex";

}

function closeStaMariaGallery(){

    document.getElementById("staMariaGallery").style.display = "none";

}

/* ================= SAN FERNANDO GALLERY ================= */

function openSanFernandoGallery() {
    document.getElementById("sanFernandoGallery").style.display = "flex";
}

function closeSanFernandoGallery() {
    document.getElementById("sanFernandoGallery").style.display = "none";
}

/* ================= PROPERTY FILTER ================= */

function filterProperties(location, button){

    const cards =
        document.querySelectorAll(".property-card");

    cards.forEach(card=>{

        const loc =
            card.dataset.location;

        if(location==="all"){

            card.style.display="block";

        }

        else if(loc.includes(location)){

            card.style.display="block";

        }

        else{

            card.style.display="none";

        }

    });

    document.querySelectorAll(".filter-btn")
        .forEach(btn=>btn.classList.remove("active"));

    button.classList.add("active");

}

/* ================= GARDEN GROOVE ================= */

function openGardenModal(){

    document.getElementById("gardenModal").style.display="flex";

}

function closeGardenModal(){

    document.getElementById("gardenModal").style.display="none";

}

/* ================= DRESSED ================= */

function openGardenDressedGallery(){

    document.getElementById("gardenDressedGallery").style.display="flex";

}

function closeGardenDressedGallery(){

    document.getElementById("gardenDressedGallery").style.display="none";

}

/* ================= BARE ================= */

function openGardenBareGallery(){

    document.getElementById("gardenBareGallery").style.display="flex";

}

function closeGardenBareGallery(){

    document.getElementById("gardenBareGallery").style.display="none";

}

/* ================= 5R ================= */

function open5RModal(){
    document.getElementById("fiveRModal").style.display="flex";
}

function close5RModal(){
    document.getElementById("fiveRModal").style.display="none";
}

function openWellfordModal() {
    document.getElementById("wellfordModal").style.display = "flex";
}

function closeWellfordModal() {
    document.getElementById("wellfordModal").style.display = "none";
}

function openChloeGallery() {
    document.getElementById("chloeGallery").style.display = "flex";
}

function closeChloeGallery() {
    document.getElementById("chloeGallery").style.display = "none";
}

// Bethany
function openBethanyGallery() {
    document.getElementById("bethanyGallery").style.display = "flex";
}

function closeBethanyGallery() {
    document.getElementById("bethanyGallery").style.display = "none";
}

// Yvonne
function openYvonneGallery() {
    document.getElementById("yvonneGallery").style.display = "flex";
}

function closeYvonneGallery() {
    document.getElementById("yvonneGallery").style.display = "none";
}

/* ================= 5R UNIT GALLERIES ================= */

// DOGWOOD
function openDogwoodGallery() {
    document.getElementById("dogwoodGallery").style.display = "flex";
}

function closeDogwoodGallery() {
    document.getElementById("dogwoodGallery").style.display = "none";
}


// ESIA
function openEsiaGallery() {
    document.getElementById("esiaGallery").style.display = "flex";
}

function closeEsiaGallery() {
    document.getElementById("esiaGallery").style.display = "none";
}


// CLARA
function openClaraGallery() {
    document.getElementById("claraGallery").style.display = "flex";
}

function closeClaraGallery() {
    document.getElementById("claraGallery").style.display = "none";
}


// BRISA
function openBrisaGallery() {
    document.getElementById("brisaGallery").style.display = "flex";
}

function closeBrisaGallery() {
    document.getElementById("brisaGallery").style.display = "none";
}

/* ================= GREENWOODS ================= */

function openGreenwoodsModal() {
    document.getElementById("greenwoodsModal").style.display = "flex";
}

function closeGreenwoodsModal() {
    document.getElementById("greenwoodsModal").style.display = "none";
}


/* ================= GREENWOODS GALLERIES ================= */

// ARIA
function openAriaGallery() {
    document.getElementById("ariaGallery").style.display = "flex";
}

function closeAriaGallery() {
    document.getElementById("ariaGallery").style.display = "none";
}


// BELLA
function openBellaGallery() {
    document.getElementById("bellaGallery").style.display = "flex";
}

function closeBellaGallery() {
    document.getElementById("bellaGallery").style.display = "none";
}





function openVideoModal(title, video) {
    const modal = document.getElementById("videoModal");
    const titleElement = document.getElementById("videoTitle");
    const player = document.getElementById("unitVideo");
    const source = document.getElementById("videoSource");
    const youtubeFrame = document.getElementById("youtubeVideoFrame");

    if (!modal || !titleElement) {
        console.error("Hindi makita ang video modal o title.");
        return;
    }

    titleElement.textContent = title;
    modal.style.display = "flex";

    const isYouTube =
        video.includes("youtube.com/embed/") ||
        video.includes("youtube-nocookie.com/embed/");

    if (isYouTube) {
        if (!youtubeFrame) return;

        if (player) {
            player.pause();
            player.style.display = "none";
        }

        youtubeFrame.style.display = "block";

        const embedUrl = new URL(video);
        embedUrl.searchParams.set("origin", window.location.origin);

        youtubeFrame.src = embedUrl.toString();
    } else {
        if (!player || !source) return;

        if (youtubeFrame) {
            youtubeFrame.src = "";
            youtubeFrame.style.display = "none";
        }

        player.style.display = "block";
        source.src = video;
        player.load();
    }
}

function closeVideoModal() {
    const modal = document.getElementById("videoModal");
    const player = document.getElementById("unitVideo");
    const youtubeFrame = document.getElementById("youtubeVideoFrame");

    if (player) {
        player.pause();
        player.currentTime = 0;
    }

    if (youtubeFrame) {
        youtubeFrame.src = "";
        youtubeFrame.style.display = "none";
    }

    if (modal) {
        modal.style.display = "none";
    }
}




// ================= CASA ARIANA =================

function openCasaArianaGallery() {
    document.getElementById("casaArianaGallery").style.display = "flex";
}

function closeCasaArianaGallery() {
    document.getElementById("casaArianaGallery").style.display = "none";
}


// ================= CASA NATALIA =================

function openCasaNataliaGallery() {
    document.getElementById("casaNataliaGallery").style.display = "flex";
}

function closeCasaNataliaGallery() {
    document.getElementById("casaNataliaGallery").style.display = "none";
}


// ================= CASA PERLA =================

function openCasaPerlaGallery() {
    document.getElementById("casaPerlaGallery").style.display = "flex";
}

function closeCasaPerlaGallery() {
    document.getElementById("casaPerlaGallery").style.display = "none";
}


// ================= CASA FELIZA =================

function openCasaFelizaGallery() {
    document.getElementById("casaFelizaGallery").style.display = "flex";
}

function closeCasaFelizaGallery() {
    document.getElementById("casaFelizaGallery").style.display = "none";
}


// ================= CASA ALICIA =================

function openCasaAliciaGallery() {
    document.getElementById("casaAliciaGallery").style.display = "flex";
}

function closeCasaAliciaGallery() {
    document.getElementById("casaAliciaGallery").style.display = "none";
}


// ================= CASA OLIVIA =================

function openCasaOliviaGallery() {
    document.getElementById("casaOliviaGallery").style.display = "flex";
}

function closeCasaOliviaGallery() {
    document.getElementById("casaOliviaGallery").style.display = "none";
}


/* ================= PLARIDEL HEIGHTS ================= */

function openPlaridelHeightsModal() {
    document.getElementById("plaridelHeightsModal").style.display = "flex";
}

function closePlaridelHeightsModal() {
    document.getElementById("plaridelHeightsModal").style.display = "none";
}


/* ================= BRISA MODERN MINIMALIST ================= */

function openBrisaModernGallery() {
    document.getElementById("brisaModernGallery").style.display = "flex";
}

function closeBrisaModernGallery() {
    document.getElementById("brisaModernGallery").style.display = "none";
}


/* ================= BRISA NERO ================= */

function openBrisaNeroGallery() {
    document.getElementById("brisaNeroGallery").style.display = "flex";
}

function closeBrisaNeroGallery() {
    document.getElementById("brisaNeroGallery").style.display = "none";
}


/* ================= BRISA STRATA ================= */

function openBrisaStrataGallery() {
    document.getElementById("brisaStrataGallery").style.display = "flex";
}

function closeBrisaStrataGallery() {
    document.getElementById("brisaStrataGallery").style.display = "none";
}


/* ================= BRISA SOLENNE ================= */

function openBrisaSolenneGallery() {
    document.getElementById("brisaSolenneGallery").style.display = "flex";
}

function closeBrisaSolenneGallery() {
    document.getElementById("brisaSolenneGallery").style.display = "none";
}

/* ================= ANNIKA GALLERY ================= */

function openAnnikaGallery() {

    const gallery =
        document.getElementById("annikaGallery");

    if (gallery) {
        gallery.style.display = "flex";
    }

}

function closeAnnikaGallery() {

    const gallery =
        document.getElementById("annikaGallery");

    if (gallery) {
        gallery.style.display = "none";
    }

}

/* ================= MINALIN PROPERTY ================= */

function openMinalinModal() {

    const modal = document.getElementById("minalinModal");

    if (modal) {
        modal.style.display = "flex";
    }

}


function closeMinalinModal() {

    const modal = document.getElementById("minalinModal");

    if (modal) {
        modal.style.display = "none";
    }

}

/* ================= MALIA GALLERY ================= */

function openMaliaGallery() {
    document.getElementById("maliaGallery").style.display = "flex";
}

function closeMaliaGallery() {
    document.getElementById("maliaGallery").style.display = "none";
}


/* ================= NAYANA GALLERY ================= */

function openNayanaGallery() {
    document.getElementById("nayanaGallery").style.display = "flex";
}

function closeNayanaGallery() {
    document.getElementById("nayanaGallery").style.display = "none";
}


/* ================= THALIA GALLERY ================= */

function openThaliaGallery() {
    document.getElementById("thaliaGallery").style.display = "flex";
}

function closeThaliaGallery() {
    document.getElementById("thaliaGallery").style.display = "none";
}


/* ================= CASA ALESSA GALLERY ================= */

function openCasaAlessaGallery() {
    const gallery = document.getElementById("casaAlessaGallery");

    if (gallery) {
        gallery.style.display = "flex";
    } else {
        console.error("Hindi makita ang casaAlessaGallery sa HTML.");
    }
}

function closeCasaAlessaGallery() {
    const gallery = document.getElementById("casaAlessaGallery");

    if (gallery) {
        gallery.style.display = "none";
    }
}


/* ================= GREENWOODS GALLERY FIX ================= */

// MAGNOLIA
function openMagnoliaGallery() {
    const gallery = document.getElementById("magnoliaGallery");

    if (gallery) {
        gallery.style.display = "flex";
    } else {
        console.error("Hindi makita ang magnoliaGallery sa HTML.");
    }
}

function closeMagnoliaGallery() {
    const gallery = document.getElementById("magnoliaGallery");

    if (gallery) {
        gallery.style.display = "none";
    }
}

// IRISH
function openIrishGallery() {
    const gallery = document.getElementById("irishGallery");

    if (gallery) {
        gallery.style.display = "flex";
    } else {
        console.error("Hindi makita ang irishGallery sa HTML.");
    }
}

function closeIrishGallery() {
    const gallery = document.getElementById("irishGallery");

    if (gallery) {
        gallery.style.display = "none";
    }
}

// DAPHNE
function openDaphneGallery() {
    const gallery = document.getElementById("daphneGallery");

    if (gallery) {
        gallery.style.display = "flex";
    } else {
        console.error("Hindi makita ang daphneGallery sa HTML.");
    }
}

function closeDaphneGallery() {
    const gallery = document.getElementById("daphneGallery");

    if (gallery) {
        gallery.style.display = "none";
    }
}

