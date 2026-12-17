import { Router } from "express";
const router = Router();
import { student_metadata_db } from "../config/db.js";
import logger from "../utils/logger.js";

router.get("/staff-list", async (req, res) => {
  try {
    const fetchStaffListQuery = `SELECT ss.id, ss.employee_no, ss.first_name, ss.father_name, ss.last_name, ssci.contact_number, ss.date_of_joining, ss.status, ss.date_of_leaving, ssci.address FROM school_metadata.support_staff ss INNER JOIN school_metadata.support_staff_contact_info ssci ON ss.id = ssci.support_staff_id WHERE ss.status = 'ACTIVE' ORDER BY ss.date_of_joining DESC;`;
    const fetchStaffListResult =
      await student_metadata_db.query(fetchStaffListQuery);
    logger.info(
      "user/staff-list | Response | fetchStaffListResult => " +
        JSON.stringify(fetchStaffListResult[0]),
    );
    return res.json(fetchStaffListResult[0]);
  } catch (error) {
    logger.error("user/staff-list | Exception =>> " + error.stack);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
