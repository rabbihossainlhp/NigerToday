const express = require("express");
const { runRenewalReminderJob } = require("../../jobs/renewalReminder.job");
const {cronController} = require("../../controllers");

const router = express.Router();

router.get("/renewal-reminders", cronController.renewalReminder);

module.exports = router;