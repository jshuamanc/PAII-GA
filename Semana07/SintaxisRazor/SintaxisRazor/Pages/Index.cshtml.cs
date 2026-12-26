using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace SintaxisRazor.Pages
{
    public class IndexModel : PageModel
    {
        [TempData]
        public string NombreUsario { get; set; } = string.Empty;
        public void OnGet()
        {

        }
    }
}
