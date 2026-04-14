using ProductManagementAPI.DTOs;

namespace ProductManagementAPI.Services.Interfaces
{
    public interface IProductService
    {
        List<ProductDto> GetAll();
        ProductDto? GetById(int id);
        
        ProductDto Create(CreateProductDto dto);
        bool Update(int id, ProductDto dto);
        bool Delete(int id);
    }
}