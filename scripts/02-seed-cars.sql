-- Seed initial car listings

INSERT INTO cars (brand, model, year, price, condition, description, image_url, status)
VALUES
  ('Toyota', 'Corolla', 2023, 25000, 'New', 'Fuel-efficient and reliable sedan perfect for daily driving', 'https://via.placeholder.com/400x300?text=Toyota+Corolla', 'available'),
  ('Honda', 'Civic', 2022, 23000, 'New', 'Stylish and sporty with excellent performance', 'https://via.placeholder.com/400x300?text=Honda+Civic', 'available'),
  ('BMW', '3 Series', 2021, 35000, 'Pre-owned', 'Luxury sedan with advanced features and smooth ride', 'https://via.placeholder.com/400x300?text=BMW+3+Series', 'available'),
  ('Mercedes', 'C-Class', 2020, 38000, 'Pre-owned', 'Premium German engineering with superior comfort', 'https://via.placeholder.com/400x300?text=Mercedes+C-Class', 'available'),
  ('Hyundai', 'Elantra', 2023, 20000, 'New', 'Affordable and spacious with modern technology', 'https://via.placeholder.com/400x300?text=Hyundai+Elantra', 'available'),
  ('Volkswagen', 'Golf', 2022, 26000, 'New', 'Compact and agile with European charm', 'https://via.placeholder.com/400x300?text=VW+Golf', 'available');
