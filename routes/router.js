import express from 'express';
import authMiddleware from '../auth.middleware.js';
import Potion from '../models/potion.model.js';

const router = express.Router();

/**
 * @swagger
 * /potions:
 *   get:
 *     summary: Retrieve a list of all potions
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: A list of potions.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Potion'
 *       500:
 *         description: Server error.
 */
router.get('/', authMiddleware, async (req, res) => {
  try {
    const potions = await Potion.find();
    res.json(potions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * @swagger
 * /potions/price-range:
 *   get:
 *     summary: Retrieve potions with a price between min and max
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: query
 *         name: min
 *         schema:
 *           type: number
 *         required: true
 *         description: Minimum price.
 *       - in: query
 *         name: max
 *         schema:
 *           type: number
 *         required: true
 *         description: Maximum price.
 *     responses:
 *       200:
 *         description: A list of potions within the specified price range.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Potion'
 *       400:
 *         description: Bad request.
 *       500:
 *         description: Server error.
 */
router.get('/price-range', authMiddleware, async (req, res) => {
  const { min, max } = req.query;
  const minPrice = parseFloat(min);
  const maxPrice = parseFloat(max);
  if (isNaN(minPrice) || isNaN(maxPrice)) {
    return res
      .status(400)
      .json({ error: 'Please provide numeric values for min and max.' });
  }
  try {
    const potions = await Potion.find({
      price: { $gte: minPrice, $lte: maxPrice },
    });
    res.json(potions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * @swagger
 * /potions/vendor/{vendor_id}:
 *   get:
 *     summary: Retrieve all potions from a specific vendor
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: vendor_id
 *         schema:
 *           type: string
 *         required: true
 *         description: The vendor ID.
 *     responses:
 *       200:
 *         description: A list of potions from the vendor.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Potion'
 *       500:
 *         description: Server error.
 */
router.get('/vendor/:vendor_id', authMiddleware, async (req, res) => {
  try {
    const potions = await Potion.find({ vendor_id: req.params.vendor_id });
    res.json(potions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * @swagger
 * /potions/{id}:
 *   get:
 *     summary: Retrieve a potion by ID
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The potion ID.
 *     responses:
 *       200:
 *         description: A single potion.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Potion'
 *       404:
 *         description: Potion not found.
 *       500:
 *         description: Server error.
 */
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const potion = await Potion.findById(req.params.id);
    if (!potion) return res.status(404).json({ error: 'Potion not found' });
    res.json(potion);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * @swagger
 * /potions:
 *   post:
 *     summary: Create a new potion
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       description: Potion object to create
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Potion'
 *     responses:
 *       201:
 *         description: Potion created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Potion'
 *       400:
 *         description: Bad request.
 */
router.post('/', authMiddleware, async (req, res) => {
  try {
    const newPotion = new Potion(req.body);
    const savedPotion = await newPotion.save();
    res.status(201).json(savedPotion);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * @swagger
 * /potions/{id}:
 *   put:
 *     summary: Update an existing potion
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The potion ID.
 *     requestBody:
 *       description: Potion object with updated fields
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Potion'
 *     responses:
 *       200:
 *         description: Potion updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Potion'
 *       404:
 *         description: Potion not found.
 *       400:
 *         description: Bad request.
 */
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const updatedPotion = await Potion.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true },
    );
    if (!updatedPotion)
      return res.status(404).json({ error: 'Potion not found' });
    res.json(updatedPotion);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * @swagger
 * /potions/{id}:
 *   delete:
 *     summary: Delete a potion by ID
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The potion ID.
 *     responses:
 *       200:
 *         description: Potion deleted successfully.
 *       404:
 *         description: Potion not found.
 *       500:
 *         description: Server error.
 */
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const deletedPotion = await Potion.findByIdAndDelete(req.params.id);
    if (!deletedPotion)
      return res.status(404).json({ error: 'Potion not found' });
    res.json({ message: 'Potion deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * @swagger
 * /potions/analytics/distinct-categories:
 *   get:
 *     summary: Get the total number of distinct categories
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: The total number of distinct categories.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 distinctCategories:
 *                   type: number
 *       500:
 *         description: Server error.
 */
router.get(
  '/analytics/distinct-categories',
  authMiddleware,
  async (req, res) => {
    try {
      const result = await Potion.aggregate([
        { $unwind: '$categories' },
        { $group: { _id: '$categories' } },
        { $count: 'distinctCategories' },
      ]);
      res.json(result.length > 0 ? result[0] : { distinctCategories: 0 });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
);

/**
 * @swagger
 * /potions/analytics/average-score-by-vendor:
 *   get:
 *     summary: Get the average potion score by vendor
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Average score grouped by vendor.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                   avgScore:
 *                     type: number
 *       500:
 *         description: Server error.
 */
router.get(
  '/analytics/average-score-by-vendor',
  authMiddleware,
  async (req, res) => {
    try {
      const result = await Potion.aggregate([
        { $group: { _id: '$vendor_id', avgScore: { $avg: '$score' } } },
      ]);
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
);

/**
 * @swagger
 * /potions/analytics/average-score-by-category:
 *   get:
 *     summary: Get the average potion score by category
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Average score grouped by category.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                   avgScore:
 *                     type: number
 *       500:
 *         description: Server error.
 */
router.get(
  '/analytics/average-score-by-category',
  authMiddleware,
  async (req, res) => {
    try {
      const result = await Potion.aggregate([
        { $unwind: '$categories' },
        { $group: { _id: '$categories', avgScore: { $avg: '$score' } } },
      ]);
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
);

/**
 * @swagger
 * /potions/analytics/strength-flavor-ratio:
 *   get:
 *     summary: Calculate the ratio between strength and flavor ratings for each potion
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: List of potions with calculated ratio.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   name:
 *                     type: string
 *                   ratio:
 *                     type: number
 *       500:
 *         description: Server error.
 */
router.get(
  '/analytics/strength-flavor-ratio',
  authMiddleware,
  async (req, res) => {
    try {
      const result = await Potion.aggregate([
        {
          $project: {
            name: 1,
            ratio: {
              $cond: [
                { $eq: ['$ratings.flavor', 0] },
                0,
                { $divide: ['$ratings.strength', '$ratings.flavor'] },
              ],
            },
          },
        },
      ]);
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
);

/**
 * @swagger
 * /potions/analytics/search:
 *   get:
 *     summary: Dynamic search endpoint
 *     description: >
 *       Group by "vendor" or "category", and apply metric (avg, sum, count) on the specified field.
 *       Example: /potions/analytics/search?groupBy=vendor&metric=avg&field=score
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: query
 *         name: groupBy
 *         schema:
 *           type: string
 *         required: true
 *         description: "Group by 'vendor' or 'category'"
 *       - in: query
 *         name: metric
 *         schema:
 *           type: string
 *         required: true
 *         description: "Metric to apply: 'avg', 'sum', or 'count'"
 *       - in: query
 *         name: field
 *         schema:
 *           type: string
 *         required: true
 *         description: "The field to apply the metric on (e.g., 'score' or 'price')"
 *     responses:
 *       200:
 *         description: Search results based on the aggregation.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                   result:
 *                     type: number
 *       400:
 *         description: Bad request.
 *       500:
 *         description: Server error.
 */
router.get('/analytics/search', authMiddleware, async (req, res) => {
  const { groupBy, metric, field } = req.query;
  if (!groupBy || !metric || !field) {
    return res
      .status(400)
      .json({
        error: 'Please specify groupBy, metric, and field as query parameters.',
      });
  }
  if (groupBy !== 'vendor' && groupBy !== 'category') {
    return res
      .status(400)
      .json({ error: 'groupBy must be either "vendor" or "category".' });
  }
  if (!['avg', 'sum', 'count'].includes(metric)) {
    return res
      .status(400)
      .json({ error: 'metric must be "avg", "sum", or "count".' });
  }
  try {
    let pipeline = [];
    let groupId = groupBy === 'vendor' ? '$vendor_id' : '$categories';
    if (groupBy === 'category') {
      pipeline.push({ $unwind: '$categories' });
    }
    let groupStage = { _id: groupId };
    if (metric === 'count') {
      groupStage.result = { $sum: 1 };
    } else if (metric === 'avg') {
      groupStage.result = { $avg: `$${field}` };
    } else if (metric === 'sum') {
      groupStage.result = { $sum: `$${field}` };
    }
    pipeline.push({ $group: groupStage });
    const result = await Potion.aggregate(pipeline);
    res.json(result.length > 0 ? result : []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
