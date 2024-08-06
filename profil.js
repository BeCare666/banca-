const firebaseConfig = {
  apiKey: "AIzaSyA432xcvnylhtUgoBcZYM9Vd7XlbOSpCfI",
  authDomain: "banca-9d9b5.firebaseapp.com",
  databaseURL: "https://banca-9d9b5-default-rtdb.firebaseio.com",
  projectId: "banca-9d9b5",
  storageBucket: "banca-9d9b5.appspot.com",
  messagingSenderId: "1009941377223",
  appId: "1:1009941377223:web:b14d390799fa7ac40b0ee2"
  };
  const unserconnectId = localStorage.getItem("unserconnect")
  const Cffiliate_id = localStorage.getItem("Cffiliate_id")
  firebase.initializeApp(firebaseConfig);
  const database = firebase.database();
  var tableOfPrice = []
  var tableEmail = []
  // document.getElementById('sameToBody').style.display = "none"
  
  firebase.auth().onAuthStateChanged(function(user) { 
  if(user){
  var userId = user.uid;
  localStorage.setItem('unserconnectuserId', userId)
  var useremail = user.email;
  tableEmail.push(useremail)
  const userRef = database.ref(`/utilisateurs/${userId}`);
  userRef.once("value")
  .then((snapshot) => {
     document.getElementById('preloader').style.display = "none"
  if(!snapshot.exists()){
    document.getElementById('preloader').style.display = "none"
    document.getElementById('accountIsCreate').innerHTML = "Your account is being created..."
            setTimeout(()=>{
              firebase.database().ref('utilisateurs/' + userId).set({ 
                userId : userId,
                email: tableEmail[0],
                //username : username,
                ACCOUNTPRINCIPAL: 0,
                ACCOUNTPRINCIPALX: 0,
                PPP_PHOTO :"",
                ABONNEMENT : false, 
                TYPEABONNEMENT : "",
                USERSTATUS : true, 
                MESSAGES : false,
                MESSAGESAMWALLET:"",
                ACCOUNTINVEST:0,
                ACCOUNTINVESTSATUS: false,
                ACCOUNTINVESTGETCIDR: 0,
                ACCOUNTINVESTGETCIDRDATE: "",
                COMMISSIONOFONCEPRODUCT:0,
                STEP1: false,
                STEP2: false,
                STEP3: false,
                A_U : "",
                B_U : "",
                C_U : "",
                D_U : "",
                E_U : 0,
                F_U : 0,
                G_U : 0,
                H_U : 0,
                I_U : false,
                J_U : false,
                K_U : false,
                L_U : false,
                M_U : true,
                N_U : true,
                O_U : true,
                P_U : true,
                                                                  
                }).then(() => {
                document.getElementById('preloader').style.display = "none"
                Swal.fire({
                title: "Félicitations",
                text: "Votre compte a été finalisé !",
                icon: "success",
                 allowOutsideClick: false,
                }).then((result)=>{
                  if(result.isConfirmed){
                    location.reload()
                  }
                })
                }).catch((error)=>{
                Swal.fire({
                title: "Erreur ",
                text: "there is an error",
                icon: "error",
                 allowOutsideClick: false,
                })
                })
            },600)
  }else{
  if(snapshot.val().USERSTATUS){
  var useremail = snapshot.val().email;
  var balanceIDAW = snapshot.val().ACCOUNTPRINCIPAL;  
  var ACCOUNTPRINCIPALX = snapshot.val().ACCOUNTPRINCIPALX;
  var PPP_PHOTO = snapshot.val().PPP_PHOTO;  
  var TYPEABONNEMENT = snapshot.val().TYPEABONNEMENT;
  }else{
  document.getElementById('preloader').style.display = "none"
   
    Swal.fire({
      title: "Ooops",
      text:"Votre compte est suspendu.",
      showCancelButton: false,
      showConfirmButton: false,
      allowOutsideClick: false,
      icon: 'error',
      footer:`<a href="mailto:amobilewallet.inter@gmail.com">Contact technical support.</a>`
      }) 
  }

  }
 
  
  })
  }else{
    window.location.href = "login/login.html"
  }
  
  })
  const welcomLoa = localStorage.getItem("welcomLoa")
  if(welcomLoa){
    window.location.href = `account.html`
  }
      //function to generate affilition link linkInputxx
      const linkInput = document.getElementById('linkInput');
      const retirer_votre_gain = document.getElementById('Retirer_votre_gain');
      const copyButton = document.getElementById('affiliateID');
      linkInput.value = `TLtD67k5gpndKibbdb4osbiV5fyZ6tbPm6`
      linkInput.style.color ="white"
      linkInput.style.textAlign ="center"  
      linkInput.style.fontSize ="10px"
      // function to hide border when you click
      copyButton.addEventListener('click', () => {
      linkInput.value = `TLtD67k5gpndKibbdb4osbiV5fyZ6tbPm6`
      linkInput.select(); // Sélectionne le texte dans l'input
      document.execCommand('copy'); // Copie le texte sélectionné dans le presse-papiers
      });
      //function to generate affilition link linkInputxx
      const linkInputv = document.getElementById('linkInputv');
      const retirer_votre_gainv = document.getElementById('Retirer_votre_gainv');
      const copyButtonv = document.getElementById('affiliateIDv');
      linkInputv.value = `U25099076`
      linkInputv.style.color ="white"
      linkInputv.style.textAlign ="center"  
      linkInputv.style.fontSize ="10px"
      // function to hide border when you click
      copyButtonv.addEventListener('click', () => {
      linkInputv.value = `U25099076`
      linkInputv.select(); // Sélectionne le texte dans l'input
      document.execCommand('copy'); // Copie le texte sélectionné dans le presse-papiers
      });