package com.exampleshop.backend.controller;

import com.exampleshop.backend.model.Product;
import com.exampleshop.backend.repository.ProductRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(
    origins = "http://localhost:5173",
    methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS},
    allowedHeaders = "*"
)
@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductRepository productRepository;

    public ProductController(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }


    @GetMapping
    public List<Product> getAllProducts(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) Double minPrice,
            @RequestParam(required = false) Double maxPrice
    ) {
        if (name != null && !name.isEmpty()) 
            return productRepository.findByNameContainingIgnoreCase(name);
        else if (minPrice != null && maxPrice != null) 
            return productRepository.findByPriceBetween(minPrice, maxPrice);
        else 
            return productRepository.findAll();
    }


    @PostMapping
    public Product addProduct(@RequestBody Product product) {
        if (product.getName() == null || product.getName().isEmpty()) {
            throw new IllegalArgumentException("Name is required");
        }
        if (product.getPrice() == null) {
            product.setPrice(0.0);
        }
        if (product.getQuantity() == null) {
            product.setQuantity(0);
        }
        if (product.getSeller_name() == null || product.getSeller_name().isEmpty()) {
            product.setSeller_name("Unknown");
        }

        System.out.println("Saving product: " + product);
        return productRepository.save(product);
    }

  
    @PutMapping("/{id}")
    public Product updateProduct(@PathVariable Long id, @RequestBody Product updatedProduct) {
        return productRepository.findById(id).map(product -> {
            product.setName(updatedProduct.getName());
            product.setDescription(updatedProduct.getDescription());
            product.setCategory(updatedProduct.getCategory());
            product.setSubcategory(updatedProduct.getSubcategory());
            product.setSeller_name(updatedProduct.getSeller_name());
            product.setPrice(updatedProduct.getPrice());
            product.setQuantity(updatedProduct.getQuantity());
            return productRepository.save(product);
        }).orElseThrow(() -> new RuntimeException("Product not found"));
    }

  
    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id) {
        productRepository.deleteById(id);
    }
}
