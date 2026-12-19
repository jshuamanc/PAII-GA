using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace Asistencias.Pages
{
    public class AsistenciasModel : PageModel
    {
        public static string curso { get; set; } = "Programación Aplicada II";
        public static List<Alumno> ListaAlumnos { get; set; } = new List<Alumno>()
        {
            new Alumno { Nombre="Juan Pérez", Carrera="Ingeniería Civil", Hora="08:05 AM"},
            new Alumno { Nombre="Carlos Paredes", Carrera="Ingeniería Civil", Hora="08:05 AM"}
        };
        public void OnGet()
        {
        }
    }
}
