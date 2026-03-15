import express from 'express'
import {
  getAllMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  seedMenuItems,
} from '../controllers/menuController.js'

const router = express.Router()

// Seed route – for demo/development only
router.post('/seed', seedMenuItems)

// CRUD routes
router.route('/')
  .get(getAllMenuItems)
  .post(createMenuItem)

router.route('/:id')
  .get(getMenuItemById)
  .put(updateMenuItem)
  .delete(deleteMenuItem)

export default router
