
function toggleChat() {
    const box = document.getElementById("chatBox");
    box.style.display = box.style.display === "flex" ? "none" : "flex";
}

function enviarComEnter(e) {
    if (e.key === "Enter") sendMessage();
}

function sendMessage() {
    const input = document.getElementById("chatText");
    const msg = input.value.trim();
    if (msg === "") return;

    const chat = document.getElementById("chatMessages");

    // Mensagem do usuário
    chat.innerHTML += `<p class="user">${msg}</p>`;
    input.value = "";
    chat.scrollTop = chat.scrollHeight;

    // Resposta automática
    setTimeout(() => {
        const resposta = gerarResposta(msg);
        chat.innerHTML += `<p class="bot">${resposta}</p>`;
        chat.scrollTop = chat.scrollHeight;
    }, 500);
}

function gerarResposta(texto) {
    texto = texto.toLowerCase();

    if (texto.includes("ola") || texto.includes("oi") || texto.includes("bom dia") || texto.includes("boa noite")) {
        return "Olá! 😊 Me chamo Karine. Como posso ajudar você hoje?";
    }

    if (texto.includes("servico") || texto.includes("serviços") || texto.includes("faz") || texto.includes("o que você faz")) {
        return "Ofereço serviços de desenvolvimento front-end, criação de sistemas web, design de interfaces (UI) e implementação de layouts totalmente responsivos para todos os tamanhos de tela. Já possuo alguns projetos desenvolvidos que demonstram meu trabalho e minha experiência.";
    }

    if (texto.includes("preço") || texto.includes("valor") || texto.includes("quanto")) {
        return "Os valores variam conforme o projeto. Se quiser, posso enviar uma estimativa inicial 😉";
    }

    if (texto.includes("portfolio") || texto.includes("portfólio")) {
        return "Meu portfólio está em construção, mas posso te enviar alguns projetos recentes!";
    }

    if (texto.includes("contato") || texto.includes("whatsapp")) {
        return "Você pode falar comigo diretamente pelo WhatsApp: <br>📱 <b>(99) 99185-6737</b>";
    }

    if (texto.includes("nome")) {
        return "Meu nome é KBot 🤖, assistente virtual da Karine!";
    }

    if (texto.includes("tchau") || texto.includes("até mais")) {
        return "Tchauu! ✨ Se precisar, é só me chamar!";
    }

    return "Hmmm, ainda estou aprendendo sobre isso 😅<br>Mas posso te ajudar com serviços, preços, contato e muito mais!";
}

