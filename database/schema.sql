-- Portfolio Database Schema

-- Create database
CREATE DATABASE portfolio_db;

-- Connect to database
\c portfolio_db;

-- Create contacts table
CREATE TABLE contacts (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Create projects table
CREATE TABLE projects (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    technologies TEXT,
    github_url VARCHAR(500),
    demo_url VARCHAR(500),
    image_url VARCHAR(500),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX idx_contacts_email ON contacts(email);
CREATE INDEX idx_contacts_created_at ON contacts(created_at DESC);
CREATE INDEX idx_projects_created_at ON projects(created_at DESC);

-- Insert sample projects (optional)
INSERT INTO projects (title, description, technologies, github_url, demo_url) VALUES
('E-Commerce Platform', 'Full-featured e-commerce platform with user authentication, product catalog, shopping cart, and payment integration.', 'React,Spring Boot,PostgreSQL,Stripe API', 'https://github.com', 'https://demo.com'),
('Task Management System', 'Collaborative task management application with real-time updates, team collaboration, and analytics.', 'React,Spring Boot,WebSocket,PostgreSQL', 'https://github.com', 'https://demo.com'),
('Social Media Dashboard', 'Analytics dashboard for social media metrics with data visualization and scheduled reporting.', 'React,Spring Boot,PostgreSQL,Chart.js', 'https://github.com', 'https://demo.com');

-- Grant privileges (adjust username as needed)
GRANT ALL PRIVILEGES ON DATABASE portfolio_db TO postgres;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO postgres;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO postgres;
