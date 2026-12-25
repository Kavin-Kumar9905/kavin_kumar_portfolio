package com.hearthandbrew.api.model;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity @Table (name="menu_items")
public class MenuItems {
    @Id 
    private String id;

    private String name;
    private String category;
    private BigDecimal price;

    @Column (columnDefinition="TEXT")
    private String sizes;

    @Column (name="size_upcharge")
    private BigDecimal priceUpCharge;

    @Column (columnDefinition="TEXT")
    private String description;

    @Column (columnDefinition="TEXT")
    private String ingredients;

    private Integer calories;
    private String image;
    private String alt;
    private Boolean featured;
    private Boolean available;

    @Column (name="is_new")
    private Boolean isNew;

    public MenuItems() {}

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public String getSizes() {
        return sizes;
    }

    public void setSizes(String sizes) {
        this.sizes = sizes;
    }

    public BigDecimal getPriceUpCharge() {
        return priceUpCharge;
    }

    public void setPriceUpCharge(BigDecimal priceUpCharge) {
        this.priceUpCharge = priceUpCharge;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getIngredients() {
        return ingredients;
    }

    public void setIngredients(String ingredients) {
        this.ingredients = ingredients;
    }

    public Integer getCalories() {
        return calories;
    }

    public void setCalories(Integer calories) {
        this.calories = calories;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public String getAlt() {
        return alt;
    }

    public void setAlt(String alt) {
        this.alt = alt;
    }

    public Boolean getFeatured() {
        return featured;
    }

    public void setFeatured(Boolean featured) {
        this.featured = featured;
    }

    public Boolean getAvailable() {
        return available;
    }

    public void setAvailable(Boolean available) {
        this.available = available;
    }

    public Boolean getIsNew() {
        return isNew;
    }

    public void setIsNew(Boolean isNew) {
        this.isNew = isNew;
    }
}
