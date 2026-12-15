using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace Asistencias.Pages
{
    public class AsistenciasModel : PageModel
    {
        public static string curso { get; set; } = "Programación Aplicada II";
        public void OnGet()
        {
        }
    }
}
