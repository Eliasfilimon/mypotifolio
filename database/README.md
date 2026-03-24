# Database Setup Instructions

## PostgreSQL Installation

### Ubuntu/Debian
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### macOS
```bash
brew install postgresql
brew services start postgresql
```

### Windows
Download and install from: https://www.postgresql.org/download/windows/

## Database Configuration

1. **Login to PostgreSQL:**
```bash
sudo -u postgres psql
```

2. **Create Database and User:**
```sql
CREATE USER postgres WITH PASSWORD 'postgres';
CREATE DATABASE portfolio_db;
GRANT ALL PRIVILEGES ON DATABASE portfolio_db TO postgres;
```

3. **Run Schema:**
```bash
psql -U postgres -d portfolio_db -f database/schema.sql
```

Or execute the SQL commands from schema.sql manually.

## Environment Configuration

Update the database credentials in `backend/src/main/resources/application.properties` if different from defaults:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/portfolio_db
spring.datasource.username=postgres
spring.datasource.password=postgres
```

## Verify Connection

```bash
psql -U postgres -d portfolio_db -c "SELECT * FROM contacts;"
```

## Common Issues

### Connection Refused
- Ensure PostgreSQL is running: `sudo systemctl status postgresql`
- Check PostgreSQL port: Default is 5432

### Authentication Failed
- Verify username and password in application.properties
- Check pg_hba.conf for authentication method

### Database Does Not Exist
- Create database manually: `CREATE DATABASE portfolio_db;`
