using Microsoft.AspNetCore.Mvc;
using Ecommerce.Services;
using Ecommerce.Models;
namespace Ecommerce.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CustomerController : ControllerBase
    {
        private readonly EcommerceDbContext _context;

        public CustomerController(EcommerceDbContext context)
        {
            _context = context;
        }

        [HttpGet("Products")]
        public IActionResult Products()
        {
            return Ok(_context.Products.ToList());
        }
    }
}