const { Pool } = require("pg");
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

class HostelModel {
  async searchHostels(filters) {
    try {
      let query = `
                SELECT 
                    hostel_id,
                    hostel_name,
                    area as location,
                    mode_of_accommodation,
                    rent_per_person as cost,
                    deposit,
                    number_of_people as occupancy,
                    gendertype as gender,
                    contact_details,
                    facilities_provided,
                    washroom_availability,
                    mess_available,
                    distance_to_college as distance,
                    best_mode_of_transport
                FROM hostel_details 
                WHERE 1=1
            `;

      const params = [];
      let paramCount = 0;

      console.log("Search filters:", filters);

      // Add filters - only apply if they have values
      if (filters.keyword && filters.keyword.trim() !== "") {
        paramCount++;
        query += ` AND (
                    COALESCE(hostel_name, '') ILIKE $${paramCount} OR 
                    COALESCE(area, '') ILIKE $${paramCount} OR 
                    COALESCE(facilities_provided, '') ILIKE $${paramCount} OR
                    COALESCE(mode_of_accommodation, '') ILIKE $${paramCount}
                )`;
        params.push(`%${filters.keyword}%`);
      }

      if (filters.location && filters.location.trim() !== "") {
        paramCount++;
        query += ` AND COALESCE(area, '') ILIKE $${paramCount}`;
        params.push(`%${filters.location}%`);
      }

      if (filters.gender && filters.gender.trim() !== "") {
        paramCount++;
        if (filters.gender === "boys") {
          query += ` AND (COALESCE(gendertype, '') ILIKE $${paramCount} OR gendertype = 'Boy' OR gendertype = 'BOYS')`;
          params.push("%boy%");
        } else if (filters.gender === "girls") {
          query += ` AND (COALESCE(gendertype, '') ILIKE $${paramCount} OR gendertype = 'Girl' OR gendertype = 'GIRLS')`;
          params.push("%girl%");
        } else {
          query += ` AND COALESCE(gendertype, '') ILIKE $${paramCount}`;
          params.push(`%${filters.gender}%`);
        }
      }

      // Cost filters - only apply if both min and max are provided
      if (
        filters.costMin &&
        !isNaN(filters.costMin) &&
        filters.costMax &&
        !isNaN(filters.costMax)
      ) {
        paramCount++;
        query += ` AND (rent_per_person IS NULL OR rent_per_person >= $${paramCount})`;
        params.push(parseInt(filters.costMin));

        paramCount++;
        query += ` AND (rent_per_person IS NULL OR rent_per_person <= $${paramCount})`;
        params.push(parseInt(filters.costMax));
      } else if (filters.costMin && !isNaN(filters.costMin)) {
        paramCount++;
        query += ` AND (rent_per_person IS NULL OR rent_per_person >= $${paramCount})`;
        params.push(parseInt(filters.costMin));
      } else if (filters.costMax && !isNaN(filters.costMax)) {
        paramCount++;
        query += ` AND (rent_per_person IS NULL OR rent_per_person <= $${paramCount})`;
        params.push(parseInt(filters.costMax));
      }

      // Occupancy filter - handle NULL values
      if (filters.occupancy && !isNaN(filters.occupancy)) {
        paramCount++;
        query += ` AND (number_of_people IS NULL OR number_of_people <= $${paramCount})`;
        params.push(parseInt(filters.occupancy));
      }

      // Deposit filter - handle NULL values
      if (filters.deposit && !isNaN(filters.deposit)) {
        paramCount++;
        query += ` AND (deposit IS NULL OR deposit <= $${paramCount})`;
        params.push(parseInt(filters.deposit));
      }

      // Only show records that have at least some basic information
      query += ` AND (hostel_name IS NOT NULL OR area IS NOT NULL)`;

      query += ` ORDER BY 
                CASE WHEN hostel_name IS NOT NULL THEN 0 ELSE 1 END,
                hostel_name`;

      console.log("Final Query:", query);
      console.log("Query Parameters:", params);

      const result = await pool.query(query, params);
      console.log("Results found:", result.rows.length);

      return result.rows;
    } catch (error) {
      console.error("Error searching hostels:", error);
      throw error;
    }
  }

  async getAllAreas() {
    try {
      const result = await pool.query(`
                SELECT DISTINCT area 
                FROM hostel_details 
                WHERE area IS NOT NULL AND area != '' AND area != '\\N'
                ORDER BY area
            `);
      return result.rows;
    } catch (error) {
      console.error("Error fetching areas:", error);
      throw error;
    }
  }

  async getAllHostels() {
    try {
      const result = await pool.query(`
                SELECT 
                    hostel_id,
                    COALESCE(hostel_name, 'Unnamed Hostel') as hostel_name,
                    COALESCE(area, 'Unknown Area') as area,
                    COALESCE(rent_per_person, 0) as rent_per_person,
                    COALESCE(deposit, 0) as deposit,
                    COALESCE(number_of_people, 0) as number_of_people,
                    COALESCE(gendertype, 'Not Specified') as gendertype,
                    contact_details,
                    facilities_provided,
                    mode_of_accommodation
                FROM hostel_details 
                WHERE area IS NOT NULL AND area != '' AND area != '\\N'
                ORDER BY hostel_name
                LIMIT 50
            `);
      return result.rows;
    } catch (error) {
      console.error("Error fetching all hostels:", error);
      throw error;
    }
  }

  // Get hostel details with NULL handling for debugging
  async getHostelStats() {
    try {
      const stats = await pool.query(`
                SELECT 
                    COUNT(*) as total,
                    COUNT(hostel_name) as with_name,
                    COUNT(area) as with_area,
                    COUNT(rent_per_person) as with_rent,
                    COUNT(deposit) as with_deposit,
                    COUNT(number_of_people) as with_occupancy,
                    COUNT(gendertype) as with_gender
                FROM hostel_details
            `);
      return stats.rows[0];
    } catch (error) {
      console.error("Error getting hostel stats:", error);
      throw error;
    }
  }

  async testConnection() {
    try {
      const result = await pool.query(
        "SELECT COUNT(*) as count FROM hostel_details"
      );
      const stats = await this.getHostelStats();
      console.log(
        "Database connection successful. Hostels in database:",
        result.rows[0].count
      );
      console.log("Hostel Statistics:", stats);
      return true;
    } catch (error) {
      console.error("Database connection failed:", error);
      return false;
    }
  }
}

module.exports = new HostelModel();
