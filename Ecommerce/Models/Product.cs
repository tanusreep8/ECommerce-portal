using Microsoft.AspNetCore.SignalR;

namespace Ecommerce.Models
{
public class Product
{
    public int Productid { get; set; }

    public string Productname { get; set; } = "";

    public decimal Price { get; set; }

    public int Stock { get; set; }

    public string ImageUrl { get; set; } = "";
}
}