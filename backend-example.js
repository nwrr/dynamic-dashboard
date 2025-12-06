/**
 * Example Backend API Endpoints for Dynamic Dashboard
 *
 * This is a sample Express.js backend implementation to demonstrate
 * how to handle dashboard save/load operations.
 *
 * Installation:
 * npm install express cors body-parser
 *
 * Run:
 * node backend-example.js
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory storage (replace with database in production)
const dashboardStore = new Map();
const configStore = {
  sidebar: [],
  pages: []
};

/**
 * Save dashboard page configuration
 * POST /api/dashboard/save
 * Body: { pageId: string, pageName: string, widgets: Widget[] }
 */
app.post('/api/dashboard/save', (req, res) => {
  try {
    const { pageId, pageName, widgets } = req.body;

    if (!pageId || !widgets) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: pageId and widgets'
      });
    }

    // Save to store
    dashboardStore.set(pageId, {
      pageId,
      pageName,
      widgets,
      savedAt: new Date().toISOString()
    });

    console.log(`Dashboard page saved: ${pageName} (${pageId})`);

    res.json({
      success: true,
      message: 'Dashboard saved successfully',
      data: {
        id: pageId,
        pageId,
        savedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error saving dashboard:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * Save entire dashboard configuration
 * POST /api/dashboard/save-config
 * Body: DashboardConfig
 */
app.post('/api/dashboard/save-config', (req, res) => {
  try {
    const config = req.body;

    if (!config.pages || !config.sidebar) {
      return res.status(400).json({
        success: false,
        message: 'Invalid configuration format'
      });
    }

    // Save entire config
    configStore.sidebar = config.sidebar;
    configStore.pages = config.pages;
    configStore.savedAt = new Date().toISOString();

    console.log('Full dashboard configuration saved');

    res.json({
      success: true,
      message: 'Dashboard configuration saved successfully',
      data: {
        id: 'config',
        pageId: 'all',
        savedAt: configStore.savedAt
      }
    });
  } catch (error) {
    console.error('Error saving config:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * Load dashboard configuration
 * GET /api/dashboard/config
 */
app.get('/api/dashboard/config', (req, res) => {
  try {
    if (configStore.pages.length === 0) {
      return res.json({
        success: false,
        message: 'No saved configuration found'
      });
    }

    res.json({
      success: true,
      data: {
        sidebar: configStore.sidebar,
        pages: configStore.pages
      }
    });
  } catch (error) {
    console.error('Error loading config:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * Load dashboard page by ID
 * GET /api/dashboard/page/:pageId
 */
app.get('/api/dashboard/page/:pageId', (req, res) => {
  try {
    const { pageId } = req.params;
    const page = dashboardStore.get(pageId);

    if (!page) {
      return res.status(404).json({
        success: false,
        message: 'Dashboard page not found'
      });
    }

    res.json({
      success: true,
      data: page
    });
  } catch (error) {
    console.error('Error loading page:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * Delete dashboard page
 * DELETE /api/dashboard/page/:pageId
 */
app.delete('/api/dashboard/page/:pageId', (req, res) => {
  try {
    const { pageId } = req.params;

    if (!dashboardStore.has(pageId)) {
      return res.status(404).json({
        success: false,
        message: 'Dashboard page not found'
      });
    }

    dashboardStore.delete(pageId);

    res.json({
      success: true,
      message: 'Dashboard page deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting page:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * List all saved pages
 * GET /api/dashboard/pages
 */
app.get('/api/dashboard/pages', (req, res) => {
  try {
    const pages = Array.from(dashboardStore.values()).map(page => ({
      pageId: page.pageId,
      pageName: page.pageName,
      widgetCount: page.widgets.length,
      savedAt: page.savedAt
    }));

    res.json({
      success: true,
      data: pages
    });
  } catch (error) {
    console.error('Error listing pages:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * Health check endpoint
 * GET /api/health
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    storedPages: dashboardStore.size
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════╗
║  Dashboard Backend API Server Running   ║
╠══════════════════════════════════════════╣
║  Port: ${PORT}                             ║
║  URL: http://localhost:${PORT}/api        ║
╚══════════════════════════════════════════╝

Available endpoints:
  POST   /api/dashboard/save
  POST   /api/dashboard/save-config
  GET    /api/dashboard/config
  GET    /api/dashboard/page/:pageId
  GET    /api/dashboard/pages
  DELETE /api/dashboard/page/:pageId
  GET    /api/health
  `);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down gracefully...');
  process.exit(0);
});

module.exports = app;
