using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.AspNetCore.Mvc.Rendering;
using System.ComponentModel.DataAnnotations;

namespace TagHelpers.Pages
{
    public class TagHelperModel : PageModel
    {
        [Display(Name = "Correo Electrónico")]
        [DataType(DataType.EmailAddress)]
        [Required(ErrorMessage ="El correo es obligatorio")]
        public string CorreoElectronico { get; set; } = string.Empty;

        public List<SelectListItem> numeros { get; set; } = Enumerable.Range(1, 10).Select(n => new SelectListItem
        {
            Value = n.ToString(),
            Text = n.ToString()
        }).ToList();

        public int numeroSeleccionado { get; set; }

        [BindProperty]
        public int personaSeleccionada { get; set; }
        public List<Persona> personas { get; set; } = new();

        [BindProperty]
        public EstadoDocumento estado { get; set; }

        [BindProperty]
        [MinLength(5, ErrorMessage ="Mínimo 5 caracteres")]
        [MaxLength(20, ErrorMessage ="Máximo 20 caracteres")]
        [Required(ErrorMessage = "La observación es obligatorio")]
        [Display(Name = "Observaciones")]
        public string observaciones { get; set; } = string.Empty;

        public void OnGet()
        {
            personas = new List<Persona>
            {
                new Persona{Id=1,Nombre="Juan" },
                new Persona{Id=2,Nombre="María" },
                new Persona{Id=3,Nombre="Carlos" },
                new Persona{Id=4,Nombre="José" },

            };
        }

        public IActionResult OnPost()
        {
            if (!ModelState.IsValid)
            {
                return Page();
            }
            return RedirectToPage("Index");
        }
    }
}
