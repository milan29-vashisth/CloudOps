
const express = require("express");
const router = express.Router();

const startTime = new Date();

const services = [
    { name: "Azure Infrastructure", status: "Operational", type: "Cloud" },
    { name: "Docker Container", status: "Operational", type: "Container" },
    { name: "AKS Cluster", status: "Operational", type: "Kubernetes" },
    { name: "Terraform", status: "Operational", type: "IaC" }
];

router.get("/", (req, res) => {
    res.render("dashboard", {
        title: "CloudOps Platform",
        services,
        environment: process.env.NODE_ENV || "development"
    });
});

router.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        application: "cloudops-app",
        environment: process.env.NODE_ENV || "development",
        uptime: Math.floor(process.uptime()),
        timestamp: new Date().toISOString()
    });
});

router.get("/api/services", (req, res) => {
    res.json({ services });
});

router.get("/api/info", (req, res) => {
    res.json({
        application: "CloudOps Platform",
        version: "1.0.0",
        startedAt: startTime.toISOString(),
        nodeVersion: process.version
    });
});

module.exports = router;
