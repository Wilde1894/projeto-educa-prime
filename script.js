document.addEventListener("DOMContentLoaded", () => {
  
  // --- BANNER DE COOKIES ---
  const cookieBanner = document.getElementById("cookie-banner");
  const acceptBtn = document.getElementById("accept-cookies");

  if (!localStorage.getItem("cookiesAccepted")) {
    if(cookieBanner) cookieBanner.classList.remove("hidden");
  }

  if(acceptBtn) {
    acceptBtn.addEventListener("click", () => {
      localStorage.setItem("cookiesAccepted", "true");
      cookieBanner.classList.add("hidden");
    });
  }

  // --- FORMULÁRIO NEWSLETTER (SIMULAÇÃO) ---
  const newsForm = document.getElementById("newsletter-form");
  if (newsForm) {
    newsForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nome = document.getElementById("nome-lead").value;
      alert(`Obrigado, ${nome}! Seu e-mail foi cadastrado em nossa base institucional.`);
      newsForm.reset();
    });
  }

  // --- DADOS DOS CURSOS (MODAL) ---
  const dadosCursos = {
    gestao: {
      titulo: "Gestão de Projetos Ágeis",
      conteudo: `
        <p><strong>Carga Horária:</strong> 40 horas</p>
        <p><strong>Conteúdo Programático:</strong></p>
        <ul style="list-style: disc; margin-left: 20px;">
          <li>Fundamentos do PMI e PMBOK.</li>
          <li>Scrum e Kanban para alta performance.</li>
          <li>Ferramentas: Trello, Jira e Asana.</li>
          <li>Liderança e resolução de conflitos.</li>
        </ul>
        <p style="margin-top:15px"><strong>Certificação:</strong> Inclusa.</p>
      `
    },
    python: {
      titulo: "Python Pro: Data & Backend",
      conteudo: `
        <p><strong>Carga Horária:</strong> 60 horas</p>
        <p><strong>Conteúdo Programático:</strong></p>
        <ul style="list-style: disc; margin-left: 20px;">
          <li>Lógica de programação avançada.</li>
          <li>Automação e Scripts.</li>
          <li>Web com Django e Flask.</li>
          <li>Introdução a Ciência de Dados e IA.</li>
        </ul>
      `
    },
    marketing: {
      titulo: "Especialista em Marketing Digital",
      conteudo: `
        <p><strong>Carga Horária:</strong> 35 horas</p>
        <p><strong>Conteúdo Programático:</strong></p>
        <ul style="list-style: disc; margin-left: 20px;">
          <li>Gestão de Tráfego (Ads).</li>
          <li>SEO Técnico e Conteúdo.</li>
          <li>Inbound Marketing e Funis de Venda.</li>
          <li>Google Analytics 4.</li>
        </ul>
      `
    },
    design: {
      titulo: "Design Gráfico Corporativo",
      conteudo: `
        <p><strong>Carga Horária:</strong> 50 horas</p>
        <p><strong>Conteúdo Programático:</strong></p>
        <ul style="list-style: disc; margin-left: 20px;">
          <li>Adobe Photoshop e Illustrator.</li>
          <li>Figma para Interfaces (UI).</li>
          <li>Psicologia das Cores e Tipografia.</li>
          <li>Criação de Identidade Visual.</li>
        </ul>
      `
    }
  };

  // --- FUNÇÕES DE ABRIR/FECHAR MODAL ---
  window.abrirModal = function(cursoId, event) {
    if(event) event.preventDefault();
    const modal = document.getElementById("modal-curso");
    const titulo = document.getElementById("modal-titulo");
    const corpo = document.getElementById("modal-corpo");

    const info = dadosCursos[cursoId];

    if (info) {
      titulo.innerText = info.titulo;
      corpo.innerHTML = info.conteudo;
      modal.classList.add("active");
    }
  };

  window.fecharModal = function() {
    document.getElementById("modal-curso").classList.remove("active");
  };

  window.onclick = function(event) {
    const modal = document.getElementById("modal-curso");
    if (event.target == modal) {
      fecharModal();
    }
  };
});