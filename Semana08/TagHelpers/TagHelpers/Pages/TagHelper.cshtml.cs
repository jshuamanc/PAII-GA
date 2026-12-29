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

        public void OnGet()
        {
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
