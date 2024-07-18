const firebaseConfig = {
    apiKey: "AIzaSyA432xcvnylhtUgoBcZYM9Vd7XlbOSpCfI",
    authDomain: "banca-9d9b5.firebaseapp.com",
    databaseURL: "https://banca-9d9b5-default-rtdb.firebaseio.com",
    projectId: "banca-9d9b5",
    storageBucket: "banca-9d9b5.appspot.com",
    messagingSenderId: "1009941377223",
    appId: "1:1009941377223:web:b14d390799fa7ac40b0ee2"
  };

firebase.initializeApp(firebaseConfig);

$(document).ready(function() {
    var dialCodeTable = []
    var input = $("#mobile_code");
    input.intlTelInput({
    initialCountry: "bj",
    separateDialCode: true,
    // utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js"
    });
    var dialCode = input.intlTelInput("getSelectedCountryData").dialCode;
    dialCodeTable.push(dialCode)
    input.on("countrychange", function(e) {
    var dialCode = input.intlTelInput("getSelectedCountryData").dialCode;
    dialCodeTable.push(dialCode)
    });  
    document.getElementById('smsForm').addEventListener('submit', function(e) {
    e.preventDefault();
    var dialCode = dialCodeTable.slice(-1)[0];
    const phoneNumberx = document.getElementById('mobile_code').value;
    var phoneNumber = `+${dialCode}${phoneNumberx}` // 940203458 && phoneuserIDvalue !=="" && /^\d{7,}$/.test(phoneuserIDvalue)
    if( phoneNumber){
      // Obtenir une référence à l'objet d'authentification
        const auth = firebase.auth();
        // Configurer l'application pour envoyer un SMS
        const appVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container');  
        // Envoyer le code de vérification au numéro de téléphone
        auth.signInWithPhoneNumber(phoneNumber, appVerifier)
          .then((confirmationResult) => {
            // Le code de vérification a été envoyé avec succès
            const verificationCode = prompt('Entrez le code de vérification que vous avez reçu par SMS :');   
            // Vérifier le code de vérification
            return confirmationResult.confirm(verificationCode);
          })
          .then((result) => {
          // L'utilisateur a été authentifié avec succès
          // console.log('Authentification réussie pour', result.user.phoneNumber);
           var useruid = result.user.uid
           var phoneNumber = result.user.phoneNumber
           localStorage.setItem('userconnect', useruid)
           localStorage.setItem('userphoneNumber', phoneNumber)
           window.location.href = "../loan-details.html"
          })
          .catch((error) => {
            // Une erreur s'est produite lors de l'envoi du code de vérification ou de l'authentification
            //console.error('Erreur d\'authentification par numéro de téléphone:', error);
            Swal.fire({
                title: "Ooops",
                text: `ERROR`,
                icon: 'error'
              })
          });
    
      
        }else{
          //alert("les données ne sont pas")
          //document.getElementById('preloader').style.display = "none"
        }
    });
    });
           // Obtenez la référence de l'élément input
           const inputElement = document.getElementById("mobile_code");

           // Ajoutez un gestionnaire d'événements oninput pour exécuter la fonction
           inputElement.addEventListener("input", function() {
               validerSaisie(this);
           });
         // Fonction de validation
         function validerSaisie(input) {
           const valeurSaisie = input.value;
           const regexLettresAvecEspaces = /^\d+/;
           input.value = input.value.replace(/[^0-9]/g, "")
           if (!regexLettresAvecEspaces.test(valeurSaisie)) { 
           // Effacez la saisie incorrecte
           input.value = input.value.replace(/\D/g, '');
         
           }
           }