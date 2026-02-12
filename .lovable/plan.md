

## SEMAB Projects Website Replica

A multi-language corporate website for bicycle parking solutions, replicating the structure and design of semabprojects.com with 3 languages (CAT/ESP/ENG), all content stored in JSON files, and SEO-friendly URLs.

---

### 1. Multi-Language System & Routing
- Language context provider with CAT, ESP, and ENG support
- URL structure: `/{lang}/`, `/{lang}/products`, `/{lang}/products/bicycles/u-invertida`, etc.
- Language switcher in the footer (CAT | ESP | ENG)
- All translatable text stored in JSON files (`ca.json`, `es.json`, `en.json`)
- Default language redirect from `/` to `/en/`

### 2. Global Layout
- **Top bar**: Phone number (+34 938 521 099) and email (info@semabprojects.com) in dark green
- **Header**: SEMAB Projects logo (placeholder) + navigation menu (Home, Products, Projects, Distributors, Contact)
- **Footer**: Catalog download link, newsletter signup field, social media icons (YouTube, Facebook, Twitter, LinkedIn, Instagram), language selector, legal links (Legal Notice, Quality Policy, About Us), company address and copyright
- Green and white color scheme matching the original brand

### 3. Home Page
- Hero section with background image overlay, headline "Solutions for parking" and subtitle
- **New Products** section: 4 product cards in a grid with placeholder images, product name, short description, and category badge
- **Latest Projects** section: 4 project cards in a grid with placeholder images, project name, and description

### 4. Products Page
- Category tabs/filters: Bicycles, Scooters, Others
- Product grid (4 columns) with cards showing: placeholder image, product name, description excerpt, category badge
- Each card links to an individual product detail page
- Products data stored in JSON, organized by category

### 5. Product Detail Pages
- URL-friendly slugs (e.g., `/en/products/bicycles/u-invertida`)
- Product name, full description, image gallery with placeholder images
- Category breadcrumb navigation

### 6. Projects Page
- Grid of project cards (4 columns) with placeholder images, project name, and description
- Each card links to an individual project detail page
- Projects data stored in JSON

### 7. Project Detail Pages
- URL-friendly slugs (e.g., `/en/projects/cubic`)
- Full project description, image gallery with placeholders

### 8. Distributors Page
- Static map placeholder (embedded Google Maps iframe or placeholder image)
- Grid of distributor cards with logos (placeholders) and company info

### 9. Contact Page
- Map placeholder at the top
- Contact form (visual only): Name, Email, Subject, Message fields with a Send button
- Form validation with user feedback (toast notification, no actual email sending)

### 10. Additional Static Pages
- Legal Notice, Quality Policy, About Us — simple content pages with text from JSON files

