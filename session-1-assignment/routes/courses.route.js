const express = require("express");
const router = express.Router();
const db = require("../models");

// Show users
router.get("/", async (req, res) => {
  const courses = await db.Courses.findAll();
  res.render("courses", { courses });
});

// Create user
router.post("/", async (req, res) => {
    try {
        const { name, duration, fees } = req.body;
        await db.Courses.create({ name, duration, fees });
        res.redirect("/courses");
    } catch (error) {
        console.log("Error while creating course: ", error);
    }
});

router.post("/delete/:id", async (req, res) => {
    try {
        const id = req.params.id;
        await db.Courses.destroy({ where: { id } });
        res.redirect("/courses");

    } catch (error) {
        console.log("Error while deleting course: ", error);
    }
})

router.post("/edit/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { name, duration, fees } = req.body;
        await db.Courses.update({ name, duration, fees }, { where: { id } });
        res.redirect("/courses");
    } catch (error) {
        console.log("Error while updating course: ", error);
    }
})

router.get("/edit/:id", (req, res) => {
    db.Courses.findByPk(req.params.id)
        .then(course => {
            res.render("editCourse", { course });
        })
        .catch(error => {
            console.log("Error while fetching course: ", error);
        });
})

module.exports = router;
