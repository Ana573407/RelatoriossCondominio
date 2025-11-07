document.addEventListener("DOMContentLoaded", () => {
    const ctxPagamentos = document.getElementById("pagamentosChart");

    // --- Gráfico de pagamentos (Visão Geral) ---
    if (ctxPagamentos) {
        // Pega os dados JSON injetados pelo Razor
        const rawData = ctxPagamentos.dataset.pagamentos || "[]";
        const dados = JSON.parse(rawData);

        new Chart(ctxPagamentos, {
            type: 'line',
            data: {
                // Rótulos ajustados para Domingo a Sábado, correspondendo ao seu código Razor anterior
                labels: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
                datasets: [{
                    label: 'Pagamentos',
                    data: dados,
                    borderWidth: 2,
                    borderColor: '#4F46E5', // Azul
                    backgroundColor: 'rgba(99, 102, 241, 0.2)',
                    fill: true,
                    tension: 0.4
                }]
            }
        });
    }

    // --- Troca de abas ---
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove 'selected' de todas as abas e esconde o conteúdo
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('selected'));
            document.querySelectorAll('.content').forEach(c => c.style.display = 'none');

            // Adiciona 'selected' à aba clicada
            tab.classList.add('selected');
            
            const contentElement = document.getElementById(`${tab.dataset.tab}Content`);
            
            // O conteúdo da Visão Geral é 'block', Moradores e Acessos são 'flex'
            if (tab.dataset.tab === 'geral') {
                contentElement.style.display = 'block';
            } else {
                contentElement.style.display = 'flex';
            }
        });
    });

    // Inicializa a aba padrão (Visão Geral)
    document.querySelector('.tab.selected')?.click(); 
});