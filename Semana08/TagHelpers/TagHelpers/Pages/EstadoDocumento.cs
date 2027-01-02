using System.ComponentModel.DataAnnotations;

namespace TagHelpers.Pages
{
    public enum EstadoDocumento
    {
        [Display(Name ="Iniciado")]
        inciado=1,
        [Display(Name = "En Revisión")]
        enRevision =2,
        [Display(Name = "Rechazado")]
        rechazado =3,
        [Display(Name = "Cancelado")]
        cancelado =4,
        [Display(Name = "Aprobado")]
        aprobado =5
    }
}
