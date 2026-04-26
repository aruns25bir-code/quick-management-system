import { Package } from "lucide-react";

function About() {
  return (
    <section>
      <div className="page-title">
        <h1>About Us</h1>
        <p>Learn about the Quick Inventory Management System.</p>
      </div>

      <div className="info-panel center-panel">
        <Package className="large-icon" />

        <h2>Quick Inventory Management System</h2>

        <p>
          Quick Inventory Management System is a smart and easy-to-use platform
          designed to help businesses manage inventory efficiently and accurately.
          It allows users to track stock levels, monitor product availability,
          and organize inventory data in a professional way.
        </p>

        <p>
          Users can add new items, update product details, delete unwanted stock,
          search products quickly, apply category filters, and manage supplier
          information using a clean and simple dashboard interface.
        </p>
        <p>
          The system also includes Login and Signup pages, Dashboard analytics,
          Inventory Reports, Contact Support, and stock status tracking such as
          In Stock, Low Stock, and Out of Stock for better business management.
        </p>

        <p>
          Data is stored using browser localStorage, making it perfect for
          frontend mini projects, academic demonstrations, and student project
          submissions without or within requiring a backend server.
        </p>

        <p>
          Our goal is to provide a fast, simple, and professional inventory
          management solution for students, startups, shops, and warehouses.
        </p>

        <strong>Version 1.0.0</strong>
      </div>
    </section>
  );
}

export default About;