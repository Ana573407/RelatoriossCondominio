using Microsoft.AspNetCore.Mvc;
using RelatoriosCondominio.Models;

namespace RelatoriosCondominio.Controllers
{
    public class DashboardController : Controller
    {
        public IActionResult Index()
        {
            var dados = new DashBoardData
            {
                PeriodoSelecionado = "Último Mês",
                PagamentosDia = 11,
                TotalPagamentosDia = 12,
                AvisosLidos = 8,
                TotalAvisos = 10,
                AcessosMes = 24,
                ReservasAtivas = 1,
                PagamentosUltimos7Dias = new int[] { 5, 8, 7, 10, 12, 4, 3 },
                UnidadesOcupadas = 55,
                TotalUnidades = 56,
                EngajamentoPercentual = 78
            };

            return View(dados);
        }

        // ✅ Dados de moradores (para os gráficos)
        [HttpGet]
        public IActionResult ObterDadosMoradores()
        {
            var data = new
            {
                proprietarios = 60,
                locatarios = 40,
                blocoA = 85,
                blocoB = 90,
                blocoC = 75,
                blocoD = 95
            };

            return Json(data);
        }

        // ✅ Dados simulados por período
        [HttpGet]
        public IActionResult ObterDadosPorPeriodo(string periodo)
        {
            var random = new Random();

            var dados = new DashBoardData
            {
                PeriodoSelecionado = periodo,
                PagamentosDia = random.Next(5, 15),
                TotalPagamentosDia = 12,
                AvisosLidos = random.Next(6, 10),
                TotalAvisos = 10,
                AcessosMes = random.Next(20, 40),
                ReservasAtivas = random.Next(0, 3),
                PagamentosUltimos7Dias = Enumerable.Range(1, 7).Select(_ => random.Next(3, 15)).ToArray(),
                UnidadesOcupadas = 55,
                TotalUnidades = 56,
                EngajamentoPercentual = random.Next(60, 90)
            };

            return Json(dados);
        }
    }
}
