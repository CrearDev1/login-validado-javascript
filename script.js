document.addEventListener('DOMContentLoaded' ,function(){
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const passwordInput = document.getElementById('password');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const confirmPasswordError = document.getElementById('confirmarPasswordError');
    const showHide = document.getElementById('show-hide');

    loginForm.addEventListener('submit',function(event){
        event.preventDefault();
        validateForm()    
    })

    emailInput.addEventListener('blur', function(){
        validateEmail()
    })
    emailInput.addEventListener('change',function(){
        clearError(emailError)
    })
 
    passwordInput.addEventListener('change',function(){
        clearError(passwordError)
    })

    confirmPasswordInput.addEventListener('change',function(){
        clearError(confirmPasswordError)
     })

//     // Funcion para ocultar y mostrar contrasenia
//     //Creacion propia.
//     // Puesto aqui con los listener

//    showHide.addEventListener('click' , ()=>{
//       const atributo = passwordInput.getAttribute('type');
//       atributo == 'password' ? passwordInput.setAttribute('type','text'):passwordInput.setAttribute('type','password');
      
//    })

    showHide.addEventListener('click', function () {
        if(passwordInput.type == 'password'){
            passwordInput.type = 'text';
            confirmPasswordInput.type = 'text';
        }else{
            passwordInput.type = 'password';
            confirmPasswordInput.type = 'password';

        }
    })

    function validateForm(){
        const isValidEmail = validateEmail()
        const isValidPassword = validatePassword()
        const passwordMatch = validatePasswordMatch()

        if(isValidEmail && isValidPassword && passwordMatch){
            //Guardar email en el local storge y generr un jason en conscol
           saveToLocalStorage();
            alert('Has ingresado con exito');
        }
    }

    function validateEmail(){
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const emailValue = emailInput.value.trim() // El trim elimina los espacio vacios al comienzo y final del input

        if(!emailRegex.test(emailValue)){
            showError(emailError,'Ingresa un email valido')
            return false
        }
        return true

    }

    function validatePassword(){
        const passwordValue = passwordInput.value.trim()

        if(passwordValue.length < 6){
            showError(passwordError,'Ingresa una contrasenia mayor a 6 caracteres')
            return false
        }

        return true
    }

    function validatePasswordMatch(){
        const passwordValue = passwordInput.value.trim()
        const confirmPasswordValue = confirmPasswordInput.value.trim()
        
        if(passwordValue != confirmPasswordValue){
           showError(confirmPasswordError,'La contrasenia no coincide')
            return false
        }
        return true
    }



    function showError(errorElement,message){
        errorElement.innerHTML = message
        errorElement.style.display = 'block'
    }

    function clearError(errorElement){
        errorElement.style.display = 'none'
    }


    function saveToLocalStorage(){
        const emailValue = emailInput.value.trim();
        localStorage.setItem('email',emailValue);
        //Todo: Hacer JSON
        const body = bodyBuilderJSON()
        console.log(body);
        
    }

    function bodyBuilderJSON () {
        return{
            "email": emailInput.value,
            "password":passwordInput.value
        }
    }

  
    
    
})





