using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace SintaxisRazor.Pages
{
    public class RegistroModel : PageModel
    {
        [BindProperty]
        public PersonaModel Persona { get; set; } = new();

        public string MensajeEstado { get; set; } = string.Empty;
        public void OnGet()
        {
            MensajeEstado = "Cargado con OnGet()";
            ViewData["Numero"] = 42;
            ViewData["Cadena"] = "Hola Alumnos UNC desde ViewData";
        }

        public async Task OnPostAsync()
        {
            await Task.Delay(5000);
            MensajeEstado = $"Cargado con OnPostAsync() para: {Persona.Nombres}";
        }
    }
}
