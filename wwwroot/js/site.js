document.addEventListener('DOMContentLoaded', function () {
    const buttons = document.querySelectorAll('.period-selector .btn');
    const tabs = document.querySelectorAll('.tab');
    const contentSections = document.querySelectorAll('.content');

    // ========================
    // Gráfico da Visão Geral
    // ========================
    const ctxGeral = document.getElementById('pagamentosChart')?.getContext('2d');
    if (ctxGeral) {
        const pagamentosData = JSON.parse(document.getElementById('pagamentosChart').dataset.pagamentos || "[10,20,15,25,30,28,22]");
        new Chart(ctxGeral, {
            type: 'bar',
            data: {
                labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
                datasets: [{
                    label: 'Pagamentos',
                    data: pagamentosData,
                    backgroundColor: '#00c853'
                }]
            },
            options: {
                responsive: true,
                scales: { y: { beginAtZero: true } }
            }
        });
    }

    // ========================
    // Gráfico de Moradores
    // ========================
    function atualizarGraficoMoradores(data) {
        const ctx = document.getElementById('graficoMoradores')?.getContext('2d');
        if (!ctx) return;
        if (window.graficoMoradores) window.graficoMoradores.destroy();
        window.graficoMoradores = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Proprietários', 'Locatários'],
                datasets: [{
                    label: 'Distribuição de Moradores',
                    data: [data.proprietarios, data.locatarios],
                    backgroundColor: ['#4CAF50', '#9C27B0']
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                scales: { x: { beginAtZero: true, max: 100 } }
            }
        });
    }

    // ========================
    // Gráfico de Blocos
    // ========================
    function atualizarGraficoBlocos(data) {
        const ctx = document.getElementById('graficoBlocos')?.getContext('2d');
        if (!ctx) return;
        if (window.graficoBlocos) window.graficoBlocos.destroy();
        window.graficoBlocos = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Bloco A', 'Bloco B', 'Bloco C', 'Bloco D'],
                datasets: [{
                    label: 'Ocupação por Bloco (%)',
                    data: [data.blocoA, data.blocoB, data.blocoC, data.blocoD],
                    backgroundColor: '#00c853'
                }]
            },
            options: {
                responsive: true,
                scales: { y: { beginAtZero: true, max: 100 } }
            }
        });
    }

    // ========================
    // Função: carregar dados de moradores
    // ========================
    function carregarDadosMoradores() {
        fetch('/Dashboard/ObterDadosMoradores')
            .then(r => r.json())
            .then(data => {
                console.log("✅ Dados recebidos:", data);
                atualizarGraficoMoradores(data);
                atualizarGraficoBlocos(data);
            })
            .catch(err => console.error("❌ Erro ao buscar dados:", err));
    }

    // ========================
    // Troca de abas
    // ========================
    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const tabId = tab.dataset.tab;
            tabs.forEach(t => t.classList.remove('selected'));
            contentSections.forEach(c => c.style.display = 'none');
            tab.classList.add('selected');
            document.querySelector(`#${tabId}Content`).style.display = 'block';

            if (tabId === 'moradores') {
                setTimeout(carregarDadosMoradores, 200);
            }
        });
    });

    // Inicializa aba padrão
    document.querySelector('.tab.selected')?.click();
});
