package com.exampleshop.backend.model;

import jakarta.persistence.*;
import java.sql.Timestamp; // <--- adaugă asta
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "product")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String description;
    private String category;
    private String subcategory;
    private String seller_name;

    @Column(nullable = false)
    private Double price;

    @Column(nullable = false)
    private Integer quantity;

    @Column(name="created_at", insertable=false, updatable=false)
    private Timestamp createdAt;

    // getters & setters
}
