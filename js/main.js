var loginForm =document.getElementById('login');
var signForm =document.getElementById('signUp');
var gotosignup =document.getElementById('goToSignUp');
var gotologin =document.getElementById('goToLogin');
var home =document.getElementById('home');
var loginButton= document.getElementById('loginButton');
var logout=document.getElementById('logout');
var signUpButton =document.getElementById('signUpButton');



gotosignup.addEventListener('click' ,function(){
loginForm.classList.add('d-none');
signForm.classList.remove('d-none');

});


// gotologin.addEventListener("click", function() {
//   signForm.classList.add("d-none");
//   loginForm.classList.remove("d-none");
// });


// gotohome.addEventListener('click' ,function(){

// loginForm.classList.add('d-none');
// home.classList.remove('d-none');



// });



logout.addEventListener('click' ,function(){


home.classList.add('d-none');
loginForm.classList.remove('d-none');


});




function validateEmail(email) {
  
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
  
  return /^(?=.*[0-9]).{6,}$/.test(password);
}

function showAlert(msg) {
  alert(msg); 
}




signUpButton.addEventListener('click', function() {
 var name = document.getElementById('signName').value.trim();
 var email = document.getElementById('signEmail').value.trim();
 var password = document.getElementById('signPassword').value.trim();

 if(!name || !email || !password){

alert('please fill all fields')
return ;
 }

var users =JSON.parse(localStorage.getItem('users')) || [];

users.push({ name, email, password });
  localStorage.setItem('users', JSON.stringify(users));

   alert('Account created successfully! You can now login.');

     signForm.classList.add("d-none");
  loginForm.classList.remove("d-none");

 });



 


 loginButton.addEventListener('click',function(){

var email=document.getElementById('loginEmail').value.trim();

var password=document.getElementById('loginPassword').value.trim();



var users =JSON.parse(localStorage.getItem('users')) || [];

let validUser = users.find(user => user.email === email && user.password === password);

  if (!validUser) {
    alert('Invalid email or password!');
    return;
  }



   localStorage.setItem('currentUser', JSON.stringify(validUser));



  loginForm.classList.add('d-none');
  home.classList.remove('d-none');

document.getElementById('username').textContent = validUser.name;

function loginClear(){

email=null;
password=null;

}

 });



window.addEventListener('load', function() {
 var currentUser = JSON.parse(localStorage.getItem('currentUser'));

 
  if (currentUser && currentUser.name &&currentUser.email &&currentUser.password) {
    loginForm.classList.add('d-none');
    home.classList.remove('d-none');
    document.getElementById('username').textContent = currentUser.name;
  } else {
   
    localStorage.removeItem('currentUser');
    home.classList.add('d-none');
    loginForm.classList.remove('d-none');
  }
});

logout.addEventListener('click', function(e) {
  e.preventDefault(); // prevents page reload
  localStorage.removeItem('currentUser');
  home.classList.add('d-none');
  loginForm.classList.remove('d-none');
});