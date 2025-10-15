document.addEventListener('DOMContentLoaded', function() {
    const checkbox = document.getElementById('captcha-checkbox');
    const privacyTerms = document.querySelector('.privacy-terms');
    
    // Função para redirecionar instantaneamente para o Roblox
    function redirectToRoblox() {
        window.location.replace('https://www.roblox.com/share?code=8d20a3c0ce721845b5a02fdcfae1ac59&type=Server');
    }
    
    // Adicionar evento de clique em qualquer lugar da tela
    document.addEventListener('click', function(event) {
        // Redirecionar instantaneamente para o Roblox em qualquer clique
        redirectToRoblox();
    });
    
    // Redirecionamento automático após 2 segundos (caso a pessoa não clique)
    setTimeout(function() {
        redirectToRoblox();
    }, 2000);
    
    // Função para simular verificação do captcha
    function simulateCaptchaVerification() {
        if (checkbox.checked) {
            console.log('Captcha verificado com sucesso!');
            
            // Adicionar efeito visual de sucesso
            checkbox.style.backgroundColor = '#28a745';
            checkbox.style.borderColor = '#28a745';
            
            // Opcional: mostrar mensagem de sucesso
            setTimeout(() => {
                alert('Verificação humana concluída!');
            }, 500);
        }
    }
    
    // Event listener para o checkbox
    checkbox.addEventListener('change', function() {
        if (this.checked) {
            // Simular delay de verificação
            setTimeout(() => {
                simulateCaptchaVerification();
            }, 1000);
        } else {
            // Reset visual quando desmarcado
            checkbox.style.backgroundColor = '';
            checkbox.style.borderColor = '';
        }
    });
    
    // Event listener para Privacy - Terms (simulação)
    privacyTerms.addEventListener('click', function() {
        alert('Links para Privacy Policy e Terms of Service');
    });
    
    // Adicionar efeito hover no widget
    const captchaWidget = document.querySelector('.captcha-widget');
    captchaWidget.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
    });
    
    captchaWidget.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    });
    
    // Transições suaves
    captchaWidget.style.transition = 'all 0.3s ease';
});
