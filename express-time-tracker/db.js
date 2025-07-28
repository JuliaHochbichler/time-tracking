import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  host: 'localhost',            
  port: 5434,              
  user: 'postgres',         
  password: 'password123',  
  database: 'postgres'      
});


export default pool;
