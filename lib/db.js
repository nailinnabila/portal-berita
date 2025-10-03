import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",
  user: "root", // ganti sesuai setting MySQL kamu
  password: "", // password MySQL
  database: "portal_berita", // nama database
});
