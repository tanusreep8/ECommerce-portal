using Microsoft.AspNetCore.Mvc;
using Ecommerce.Models;
using Ecommerce.Services;
namespace Ecommerce.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AdminController : ControllerBase
    {
        private readonly EcommerceDbContext _context;

        public AdminController(EcommerceDbContext context)
        {
            _context = context;
        }
        [HttpPost("AddProduct")]
        public IActionResult AddProduct(Product product)
        {
            _context.Products.Add(product);
            _context.SaveChanges();

            return Ok("Product Added");
        }
[HttpGet("ViewProducts")]
public IActionResult ViewProducts()
{
    return Ok(_context.Products.ToList());
}
        [HttpDelete("DeleteProduct/{id}")]
        public IActionResult DeleteProduct(int id)
        {
            var product = ProductService.Products
            .FirstOrDefault(p => p.Productid == id);
            if (product == null)
                return NotFound();
            ProductService.Products.Remove(product);
            return Ok("Product Deleted");

        }
[HttpGet("ViewCustomers")]
public IActionResult ViewCustomers()
{
    return Ok(_context.Customers.ToList());
}
[HttpPost("UpdateProduct")]
public IActionResult UpdateProduct(Product product)
{
    var existing = _context.Products.FirstOrDefault(p => p.Productid == product.Productid);
    if (existing == null)
        return NotFound("Product not found");

    existing.Productname = product.Productname;
    existing.Price = product.Price;
    existing.Stock = product.Stock;
    existing.ImageUrl = product.ImageUrl;

    _context.SaveChanges();
    return Ok("Product Updated Successfully");
}
        

    }
}