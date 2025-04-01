import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import sanitize from 'sanitize';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';

// Import your route files
import router from './routes/router.js';
import authRoutes from './routes/auth.routes.js';

const app = express();

app.use(express.json());
app.use(cors());
app.use(cookieParser());
app.use(sanitize.middleware);

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Potions API',
      version: '1.0.0',
      description: 'API for managing potions with authentication and analytics',
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
    components: {
      securitySchemes: {
        cookieAuth: {
          type: 'apiKey',
          in: 'cookie',
          name: 'demo_node+mongo_token',
        },
      },
      schemas: {
        Potion: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            price: { type: 'number' },
            score: { type: 'number' },
            ingredients: { type: 'array', items: {} },
            ratings: {
              type: 'object',
              properties: {
                strength: { type: 'number' },
                flavor: { type: 'number' },
              },
            },
            tryDate: { type: 'string', format: 'date-time' },
            categories: { type: 'array', items: { type: 'string' } },
            vendor_id: { type: 'string' },
          },
        },
      },
    },
    security: [
      {
        cookieAuth: [],
      },
    ],
  },
  apis: ['./routes/*.js'], // Read Swagger annotations from all route files in routes folder
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Mount your routes
app.use('/auth', authRoutes);
app.use('/potions', router);

// Fallback for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

export default app;
