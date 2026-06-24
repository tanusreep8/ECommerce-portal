using Microsoft.AspNetCore.Mvc;
using Ecommerce.Models;

namespace Ecommerce.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AccountController : ControllerBase
    {
        private readonly EcommerceDbContext _context;

        public AccountController(EcommerceDbContext context)
        {
            _context = context;
        }

        [HttpPost("Register")]
        public IActionResult Register(Customer customer)
        {
            _context.Customers.Add(customer);
            _context.SaveChanges();

            return Ok("Registration Successful");
        }

        [HttpPost("Login")]
        public IActionResult Login(Customer customer)
        {
            var user = _context.Customers.FirstOrDefault(x =>
                x.Email == customer.Email &&
                x.Password == customer.Password);

            if (user == null)
                return BadRequest("Invalid Login");

            return Ok("Login Successful");
        }
    }
}