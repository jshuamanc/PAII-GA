using System.ComponentModel.DataAnnotations;

namespace SintaxisRazor.Pages
{
    public class PersonaModel
    {
        [Required(ErrorMessage ="El nombre es obligatorio")]
        public string Nombres { get; set; } = string.Empty;
        [Required(ErrorMessage = "El apellido es obligatorio")]
        public string Apellidos { get; set; } = string.Empty;
        [Required(ErrorMessage = "El contraseña es obligatorio")]
        [DataType(DataType.Password)]
        public string Contrasenia { get; set; } = string.Empty;
    }
}
