using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace SintaxisRazor.Pages
{
    public class RegistroModel : PageModel
    {
        [BindProperty]
        public PersonaModel Persona { get; set; } = new();

        public string MensajeEstado { get; set; } = string.Empty;

        [TempData]
        public string NombreUsario { get; set; } = string.Empty;
        public void OnGet()
        {
            MensajeEstado = "Cargado con OnGet()";
            ViewData["Numero"] = 42;
            ViewData["Cadena"] = "Hola Alumnos UNC desde ViewData";
        }

        public async Task<IActionResult> OnPostAsync()
        {
            await Task.Delay(500);
            if (!ModelState.IsValid)
            {
                ViewData["Error"] = "Por favor completar todos los campos requeridos";
                return Page();
            }
            MensajeEstado = $"Cargado con OnPostAsync() para: {Persona.Nombres}";
            NombreUsario = $"{Persona.Nombres} {Persona.Apellidos}";

            return RedirectToPage("Index");
        }

        public IActionResult OnGetDescargarArchivo()
        {
            var contenido = "Alumnos de programación Aplicada II - Grupo A perido académico 2026-II";
            var bytes = System.Text.Encoding.UTF8.GetBytes(contenido);
            return File(bytes, "test/plain", "alumnos.txt");
        }

        public IActionResult OnGetSimularError()
        {
            return NotFound();
        }
    }
}
